import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import type { ItemId, ItemStack, PlayerState } from '../../shared/types.js';
import { CONFIG } from '../../shared/config.js';
import { addItem } from './inventory.js';
import { safePlayerState } from './player.js';
import { SqliteNpcRepository } from './living-world/repository.js';
import type { NpcRepository } from './living-world/model.js';

export interface Account { id: string; name: string; tokenHash: string; player: PlayerState }
export interface ClearRecord { id: string; boss: string; group: string[]; durationMs: number; date: string }
export interface PlayerRepository {
  findByName(name: string): Account | null;
  create(account: Account): void;
  save(player: PlayerState): void;
  recordBossClear(players: PlayerState[], record: ClearRecord): string[];
  claimPending(player: PlayerState): boolean;
  grantReward(player: PlayerState, key: string, items: ItemStack[], coins?:number): boolean;
  close(): void;
}

export interface WorldRepository extends PlayerRepository { readonly npcs: NpcRepository }

/** Gameplay depends on the repository interfaces, never SQLite statements. */
export class SqlitePlayerRepository implements WorldRepository {
  readonly database: DatabaseSync;
  readonly npcs: SqliteNpcRepository;
  constructor(path: string) {
    if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
    this.database = new DatabaseSync(path);
    this.database.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
      CREATE TABLE IF NOT EXISTS players(id TEXT PRIMARY KEY, name TEXT NOT NULL, name_key TEXT UNIQUE NOT NULL, token_hash TEXT NOT NULL, state TEXT NOT NULL, updated_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS boss_clears(id TEXT PRIMARY KEY, boss TEXT NOT NULL, group_json TEXT NOT NULL, duration_ms INTEGER NOT NULL, clear_date TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS player_boss_clears(player_id TEXT NOT NULL REFERENCES players(id), boss TEXT NOT NULL, clear_id TEXT NOT NULL REFERENCES boss_clears(id), clear_date TEXT NOT NULL, PRIMARY KEY(player_id,boss));
      CREATE TABLE IF NOT EXISTS pending_rewards(player_id TEXT NOT NULL REFERENCES players(id), item_id TEXT NOT NULL, quantity INTEGER NOT NULL, PRIMARY KEY(player_id,item_id));
      PRAGMA user_version=3;`);
    try { this.npcs = new SqliteNpcRepository(this.database); }
    catch (error) { this.database.close(); throw error; }
  }
  findByName(name: string): Account | null {
    const row = this.database.prepare('SELECT id,name,token_hash,state FROM players WHERE name_key=?').get(name.toLowerCase()) as {id: string; name: string; token_hash: string; state: string} | undefined;
    return row ? { id: row.id, name: row.name, tokenHash: row.token_hash, player: safePlayerState(JSON.parse(row.state) as PlayerState) } : null;
  }
  create(account: Account): void {
    this.database.prepare('INSERT INTO players VALUES(?,?,?,?,?,?)').run(account.id, account.name, account.name.toLowerCase(), account.tokenHash, JSON.stringify(safePlayerState(account.player)), new Date().toISOString());
  }
  save(player: PlayerState): void {
    this.database.prepare('UPDATE players SET state=?,updated_at=? WHERE id=?').run(JSON.stringify(safePlayerState(player)), new Date().toISOString(), player.id);
  }
  recordBossClear(players: PlayerState[], record: ClearRecord): string[] {
    const awarded: string[] = [];
    const copies = new Map(players.map(p => [p.id, structuredClone(p)]));
    this.database.exec('BEGIN IMMEDIATE');
    try {
      this.database.prepare('INSERT INTO boss_clears VALUES(?,?,?,?,?)').run(record.id, record.boss, JSON.stringify(record.group), record.durationMs, record.date);
      for (const player of copies.values()) {
        const inserted = this.database.prepare('INSERT OR IGNORE INTO player_boss_clears VALUES(?,?,?,?)').run(player.id, record.boss, record.id, record.date);
        if (!inserted.changes) continue;
        // Keep full inventories intact; the unique trophy waits in durable storage.
        if (!addItem(player.inventory, 'crest')) {
          this.database.prepare('INSERT OR REPLACE INTO pending_rewards VALUES(?,?,?)').run(player.id, 'crest', 1);
        }
        player.coins += CONFIG.boss.rewardCoins;
        player.bossClear = record.date;
        this.save(player);
        awarded.push(player.id);
      }
      this.database.exec('COMMIT');
      for (const original of players) {
        const copy = copies.get(original.id)!;
        original.inventory = copy.inventory;
        original.coins = copy.coins;
        original.bossClear = copy.bossClear;
      }
      return awarded;
    } catch (error) {
      this.database.exec('ROLLBACK');
      throw error;
    }
  }
  claimPending(player: PlayerState): boolean {
    const rows = this.database.prepare('SELECT item_id,quantity FROM pending_rewards WHERE player_id=?').all(player.id) as {item_id: ItemId; quantity: number}[];
    let claimed = false;
    for (const row of rows) {
      const copy = structuredClone(player);
      if (!addItem(copy.inventory, row.item_id, row.quantity)) continue;
      this.database.exec('BEGIN IMMEDIATE');
      try {
        this.database.prepare('DELETE FROM pending_rewards WHERE player_id=? AND item_id=?').run(player.id, row.item_id);
        this.save(copy);
        this.database.exec('COMMIT');
        player.inventory = copy.inventory;
        claimed = true;
      } catch (error) { this.database.exec('ROLLBACK'); throw error; }
    }
    return claimed;
  }
  grantReward(player: PlayerState, key: string, items: ItemStack[], coins=0): boolean {
    if (player.obtainedRewards.includes(key)) return false;
    const copy = structuredClone(player);
    copy.obtainedRewards.push(key);
    copy.coins+=coins;
    this.database.exec('BEGIN IMMEDIATE');
    try {
      for (const item of items) if (!addItem(copy.inventory, item.itemId, item.quantity)) this.database.prepare('INSERT INTO pending_rewards VALUES(?,?,?) ON CONFLICT(player_id,item_id) DO UPDATE SET quantity=quantity+excluded.quantity').run(copy.id, item.itemId, item.quantity);
      this.save(copy);
      this.database.exec('COMMIT');
      player.inventory = copy.inventory; player.obtainedRewards = copy.obtainedRewards; player.coins=copy.coins;
      return true;
    } catch (error) { this.database.exec('ROLLBACK'); throw error; }
  }
  close(): void { this.database.close(); }
}
