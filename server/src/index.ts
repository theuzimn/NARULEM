import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { CONFIG } from '../../shared/config.js';
import { SqlitePlayerRepository } from './repository.js';
import { GameWorld } from './world.js';
import { NetworkGateway } from './network.js';

export interface GameServerOptions { port?: number; host?: string; dbPath?: string; dev?: boolean; staticDir?: string; log?: (message: string) => void }
export async function createGameServer(options: GameServerOptions = {}) {
  const repository = new SqlitePlayerRepository(options.dbPath ?? process.env.NARULEM_DB ?? resolve('server/data/narulem.sqlite'));
  const log = options.log ?? ((message: string) => console.log(`[Narulem ${new Date().toISOString()}] ${message}`));
  const staticDir = resolve(options.staticDir ?? 'dist/client');
  const world = new GameWorld(repository, (id, message) => gateway.send(id, message), log);
  const gateway = new NetworkGateway(world, options.dev ?? process.env.NARULEM_DEV === '1');
  const server = createServer((request, response) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Cache-Control', 'no-cache');
    if (request.url === '/health') {
      response.setHeader('Content-Type', 'application/json');
      response.end(JSON.stringify({ ok: true, players: world.players.size, tick: world.tick, version: '0.4.0', livingWorld: { persistenceFailures: world.npcPersistenceFailures } }));
      return;
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') { response.writeHead(405).end(); return; }
    let pathname: string;
    try { pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname); }
    catch { response.writeHead(400).end(); return; }
    const file = resolve(staticDir, `.${pathname === '/' ? '/index.html' : pathname}`);
    if (!file.startsWith(staticDir + sep) || !existsSync(file) || !statSync(file).isFile()) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Narulem: use npm run dev para desenvolvimento ou npm run build antes de npm start.');
      return;
    }
    const mime: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
    mime['.ttf']='font/ttf';
    response.setHeader('Content-Type', mime[extname(file)] ?? 'application/octet-stream');
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).on('error', () => response.destroy()).pipe(response);
  });
  const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 2048, perMessageDeflate: false });
  wss.on('connection', (socket, request) => gateway.connect(socket, request));
  wss.on('error', error => log(`erro websocket: ${error.message}`));
  let savedAt = Date.now(), heartbeatAt = Date.now(), nextSnapshot = 0;
  const timer = setInterval(() => {
    const now = Date.now();
    try {
      // Fixed simulation delta: a stalled process cannot grant a giant movement step.
      world.step(now, 1 / CONFIG.tickRate);
      if (++nextSnapshot >= CONFIG.tickRate / CONFIG.snapshotRate) {
        nextSnapshot = 0;
        gateway.broadcast({ type: 'snapshot', world: world.snapshot() });
        const events = world.flushEvents();
        if (events.length) gateway.broadcast({ type: 'events', events });
      }
      if (now - savedAt >= CONFIG.saveInterval) { world.saveAll(); savedAt = now; }
      if (now - heartbeatAt >= 10000) { gateway.heartbeat(); heartbeatAt = now; }
    } catch (error) { log(`erro no tick: ${error instanceof Error ? error.stack : String(error)}`); }
  }, 1000 / CONFIG.tickRate);
  try {
    await new Promise<void>((resolveListen, reject) => {
      server.once('error', reject);
      server.listen(options.port ?? Number(process.env.PORT ?? 2567), options.host ?? '0.0.0.0', () => { server.off('error', reject); resolveListen(); });
    });
  } catch (error) { clearInterval(timer); repository.close(); throw error; }
  const port = (server.address() as {port: number}).port;
  log(`servidor pronto em http://localhost:${port} · 30 Hz · até ${CONFIG.maxPlayers} jogadores`);
  let closing: Promise<void> | undefined;
  const close = (): Promise<void> => closing ??= (async () => {
    clearInterval(timer);
    world.saveAll();
    for (const client of wss.clients) client.terminate();
    await new Promise<void>(resolveClose => wss.close(() => resolveClose()));
    await new Promise<void>(resolveClose => server.close(() => resolveClose()));
    repository.close();
  })();
  return { port, url: `ws://127.0.0.1:${port}/ws`, world, repository, server, gateway, close };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createGameServer().then(game => {
    let stopping = false;
    const stop = () => { if (stopping) return; stopping = true; void game.close().then(() => process.exit(0)); };
    process.on('SIGINT', stop); process.on('SIGTERM', stop);
  }).catch(error => { console.error('[Narulem] Falha ao iniciar:', error); process.exitCode = 1; });
}
