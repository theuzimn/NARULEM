import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import type { PlayerRepository } from './repository.js';
import { createPlayer } from './player.js';

export function validName(name: unknown): name is string {
  return typeof name === 'string' && /^[A-Za-zÀ-ÖØ-öø-ÿ0-9_]{3,16}$/u.test(name);
}
export function tokenHash(token: string): string { return createHash('sha256').update(token).digest('hex'); }

export class AuthService {
  constructor(private repository: PlayerRepository) {}
  login(name: unknown, suppliedToken: unknown) {
    if (!validName(name)) throw new Error('Use 3 a 16 letras, números ou _.');
    if (suppliedToken !== undefined && (typeof suppliedToken !== 'string' || suppliedToken.length > 128)) throw new Error('Token inválido.');
    const account = this.repository.findByName(name);
    if (account) {
      const candidate = tokenHash(typeof suppliedToken === 'string' ? suppliedToken : '');
      if (!timingSafeEqual(Buffer.from(candidate), Buffer.from(account.tokenHash))) throw new Error('Esse nome já está reservado. Reconecte no navegador original ou escolha outro nome.');
      return { player: account.player, token: suppliedToken as string };
    }
    const token = randomBytes(32).toString('hex');
    const player = createPlayer(randomUUID(), name);
    this.repository.create({ id: player.id, name, tokenHash: tokenHash(token), player });
    return { player, token };
  }
}
