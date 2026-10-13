import type { IncomingMessage } from 'node:http';
import { WebSocket } from 'ws';
import { CONFIG } from '../../shared/config.js';
import type { Action, ClientMessage, ServerMessage } from '../../shared/types.js';
import { AuthService } from './auth.js';
import type { GameWorld } from './world.js';

export function isLoopback(address?: string): boolean {
  return !!address && (address === '::1' || address === '127.0.0.1' || address === '::ffff:127.0.0.1');
}
export function canEnableDev(requested: boolean, address?: string): boolean {
  return requested && process.env.NARULEM_DEV === '1' && process.env.NODE_ENV !== 'production' && isLoopback(address);
}
export function validOrigin(origin: string | undefined, host: string | undefined): boolean {
  if (origin === undefined) return true; // Native tools have no browser Origin header.
  try { const parsed = new URL(origin); return ['http:', 'https:'].includes(parsed.protocol) && parsed.host.toLowerCase() === host?.toLowerCase(); }
  catch { return false; }
}
export function localDevRequest(requested: boolean, request: IncomingMessage): boolean {
  if (!canEnableDev(requested, request.socket.remoteAddress)) return false;
  const original = request.headers['x-narulem-client-address'];
  if (original !== undefined && (typeof original !== 'string' || !isLoopback(original))) return false;
  const origin = request.headers.origin;
  if (origin !== undefined) {
    try { if (!['localhost', '127.0.0.1', '[::1]', '::1'].includes(new URL(origin).hostname)) return false; }
    catch { return false; }
  }
  return true;
}
export function sanitizeChat(text: unknown): string | null {
  if (typeof text !== 'string' || text.length > CONFIG.chat.maxLength) return null;
  // Control characters are deliberately removed from user-supplied chat.
  // eslint-disable-next-line no-control-regex
  const clean = text.replace(/[<>\u0000-\u001F\u007F]/g, '').trim();
  return clean || null;
}
export class RateLimiter {
  private tokens: number;
  private time: number;
  constructor(private rate: number, private capacity: number, now = Date.now()) { this.tokens = capacity; this.time = now; }
  consume(now = Date.now()): boolean {
    this.tokens = Math.min(this.capacity, this.tokens + Math.max(0, now - this.time) * this.rate / 1000);
    this.time = now;
    if (this.tokens < 1) return false;
    this.tokens--;
    return true;
  }
}
export interface Connection { socket: WebSocket; playerId: string | null; alive: boolean; connectedAt: number; dev: boolean }
const ACTIONS = new Set<Action>(['jump', 'dash', 'attack', 'parry', 'skill', 'interact', 'potion']);
const DEV_COMMANDS = new Set(['teleport', 'resetQuest', 'giveItem', 'spawnBoss', 'spawnEnemy', 'restore', 'weaponLab', 'forceWeather']);

export class NetworkGateway {
  readonly connections = new Set<Connection>();
  private byPlayer = new Map<string, Connection>();
  private ipLogins = new Map<string, { limiter: RateLimiter; lastSeen: number }>();
  private auth: AuthService;
  constructor(private world: GameWorld, private dev: boolean) { this.auth = new AuthService(world.repository); }
  connect(socket: WebSocket, request: IncomingMessage): void {
    if (!validOrigin(request.headers.origin, request.headers.host)) { socket.close(1008, 'Origem não permitida'); return; }
    if (this.connections.size >= 24) { socket.close(1013, 'Servidor cheio'); return; }
    const connection: Connection = { socket, playerId: null, alive: true, connectedAt: Date.now(), dev: localDevRequest(this.dev, request) };
    const messages = new RateLimiter(80, 140);
    const actions = new RateLimiter(18, 24);
    let strikes = 0, attempts = 0, lastChat = 0;
    this.connections.add(connection);
    const error = (text: string) => this.write(socket, { type: 'error', text });
    const reject = (text: string) => { error(text); if (++strikes >= 8) socket.close(1008, 'Mensagens inválidas'); };
    socket.on('pong', () => { connection.alive = true; });
    socket.on('message', (raw, binary) => {
      if (!messages.consume()) { socket.close(1008, 'Muitas mensagens'); return; }
      if (binary) { reject('Envie mensagens JSON.'); return; }
      let message: Record<string, unknown>;
      try {
        const parsed: unknown = JSON.parse(raw.toString());
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
        message = parsed as Record<string, unknown>;
      } catch { reject('Mensagem inválida.'); return; }
      try {
        if (message.type === 'login') {
          if (connection.playerId || ++attempts > 5) { reject('Login já realizado ou limite excedido.'); return; }
          if (this.world.players.size >= CONFIG.maxPlayers) { error('O vale está cheio (8 jogadores). Tente novamente em instantes.'); return; }
          const ip = request.socket.remoteAddress ?? 'unknown';
          let entry = this.ipLogins.get(ip);
          if (!entry) { entry = { limiter: new RateLimiter(0.5, 30), lastSeen: Date.now() }; this.ipLogins.set(ip, entry); }
          entry.lastSeen = Date.now();
          if (!entry.limiter.consume()) { socket.close(1008, 'Muitos logins'); return; }
          const result = this.auth.login(message.name, message.token);
          if (this.byPlayer.has(result.player.id)) { error('Esse personagem já está conectado em outra aba.'); return; }
          connection.playerId = result.player.id;
          this.byPlayer.set(result.player.id, connection);
          this.world.addPlayer(result.player);
          this.write(socket, { type: 'welcome', playerId: result.player.id, token: result.token, dev: connection.dev });
          this.write(socket, { type: 'snapshot', world: this.world.snapshot() });
          this.world.log(`conexão: ${result.player.name}`);
          return;
        }
        if (!connection.playerId) { reject('Entre antes de enviar comandos.'); return; }
        const player = this.world.players.get(connection.playerId)!;
        switch (message.type) {
          case 'input': if (!this.world.setInput(player.id, message.input)) reject('Input inválido.'); break;
          case 'action':
            if (typeof message.action !== 'string' || !ACTIONS.has(message.action as Action)) { reject('Ação inválida.'); break; }
            if (actions.consume()) this.world.handleAction(player.id, message.action as Action);
            break;
          case 'equip':
            if(actions.consume()&&!this.world.equip(player.id,message.itemId))this.write(socket,{type:'notice',text:'Você precisa possuir a arma e aguardar o fim da recuperação para equipar.'});
            break;
          case 'chat': {
            const clean = sanitizeChat(message.text);
            if (!clean) { reject(`Use até ${CONFIG.chat.maxLength} caracteres no chat.`); break; }
            if (Date.now() - lastChat < CONFIG.chat.cooldown) break;
            lastChat = Date.now();
            this.broadcast({ type: 'chat', name: player.name, text: clean, time: Date.now() });
            break;
          }
          case 'settings':
            if (typeof message.sound !== 'boolean') { reject('Configuração inválida.'); break; }
            player.settings.sound = message.sound;
            break;
          case 'ping':
            if (typeof message.time === 'number' && Number.isFinite(message.time)) this.write(socket, { type: 'pong', time: message.time });
            break;
          case 'dev':
            if (!connection.dev) { reject('DEV disponível somente no servidor local habilitado.'); break; }
            if (typeof message.command !== 'string' || !DEV_COMMANDS.has(message.command)) { reject('Comando DEV inválido.'); break; }
            if (actions.consume()) this.world.devCommand(player.id, message as unknown as Extract<ClientMessage, {type: 'dev'}>);
            break;
          default: reject('Tipo de mensagem desconhecido.');
        }
      } catch (exception) {
        if (message.type === 'login' && exception instanceof Error) error(exception.message);
        else { this.world.log(`erro de comando: ${exception instanceof Error ? exception.message : String(exception)}`); error('Não foi possível processar o comando.'); }
      }
    });
    socket.on('error', exception => this.world.log(`erro websocket: ${exception.message}`));
    socket.on('close', () => {
      this.connections.delete(connection);
      if (connection.playerId) {
        const player = this.world.players.get(connection.playerId);
        try { this.world.removePlayer(connection.playerId); } catch (e) { this.world.log(`erro ao salvar: ${String(e)}`); }
        this.byPlayer.delete(connection.playerId);
        this.world.log(`desconexão: ${player?.name ?? connection.playerId}`);
      }
    });
  }
  write(socket: WebSocket, message: ServerMessage): void {
    if (socket.readyState !== WebSocket.OPEN) return;
    if (socket.bufferedAmount > 1024 * 512) { socket.close(1013, 'Conexão lenta'); return; }
    socket.send(JSON.stringify(message));
  }
  send(playerId: string, message: ServerMessage): void {
    const connection = this.byPlayer.get(playerId);
    if (connection) this.write(connection.socket, message);
  }
  broadcast(message: ServerMessage): void {
    for (const connection of this.connections) if (connection.playerId) this.write(connection.socket, message);
  }
  heartbeat(): void {
    const now = Date.now();
    for (const connection of this.connections) {
      if ((!connection.playerId && now - connection.connectedAt > 12000) || !connection.alive) { connection.socket.terminate(); continue; }
      connection.alive = false;
      connection.socket.ping();
    }
    for (const [ip, entry] of this.ipLogins) if (now - entry.lastSeen > 120000) this.ipLogins.delete(ip);
  }
}
