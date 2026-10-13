import { ITEMS, type Rarity } from '../../shared/items.js';
import { CATEGORIES, getWeapon, WEAPONS } from '../../shared/weapons.js';
import type { ItemId } from '../../shared/types.js';
import type { WeaponDefinition, WeaponId } from '../../shared/weapon-types.js';

export const RARITIES: Record<Rarity, { name: string; symbol: string }> = {
  COMMON: { name: 'Comum', symbol: '◇' }, UNCOMMON: { name: 'Incomum', symbol: '◆' },
  RARE: { name: 'Raro', symbol: '✦' }, EPIC: { name: 'Épico', symbol: '✥' }, LEGENDARY: { name: 'Lendário', symbol: '✺' }
};
export function weaponFor(id: ItemId | null): WeaponDefinition | null {
  return id && Object.hasOwn(WEAPONS, id) ? getWeapon(id as WeaponId) : null;
}
export function itemIcon(id: ItemId, className = ''): HTMLImageElement {
  const image = document.createElement('img'); image.src = `/assets/icons/${id}.png`; image.alt = ''; image.className = `pixel-icon ${className}`;
  image.width = 32; image.height = 32; image.draggable = false; return image;
}
function element<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag); node.className = className; if (text !== undefined) node.textContent = text; return node;
}

/** Item descriptions always use text nodes, including future server-supplied lore. */
export function itemCard(id: ItemId, equipped: WeaponId | null, quantity: number, actions?: { equip: (id: WeaponId | null) => void; use: () => void }): HTMLElement {
  const item = ITEMS[id], weapon = weaponFor(id), current = weaponFor(equipped), rarity = RARITIES[item.rarity];
  const card = element('article', `item-card rarity-card-${item.rarity.toLowerCase()}`);
  const heading = element('header', 'item-card-header');
  const iconFrame = element('div', 'item-card-icon'); iconFrame.append(itemIcon(id));
  const title = element('div', 'item-card-title');
  title.append(element('span', 'item-rarity', `${rarity.symbol} ${rarity.name} · ${weapon ? CATEGORIES[weapon.category] : item.type === 'material' ? 'Material' : item.type === 'consumable' ? 'Consumível' : 'Relíquia'}`), element('h3', '', item.name));
  heading.append(iconFrame, title); card.append(heading);
  if (weapon) {
    if (weapon.id === equipped) card.append(element('div', 'equipped-tag', '◆ EQUIPADA'));
    const stats = element('dl', 'weapon-stats');
    const fields = [ ['damage', 'Dano', ''], ['attackSpeed', 'Velocidade', ' /s'], ['range', 'Alcance', ''], ['stagger', 'Stagger', ' ms'] ] as const;
    for (const [key, label, suffix] of fields) {
      const row = element('div', 'weapon-stat');
      row.append(element('dt', '', label));
      const value = element('dd', '', `${Number(weapon[key].toFixed(2))}${suffix}`);
      if (current && current.id !== weapon.id) {
        const delta = Number((weapon[key] - current[key]).toFixed(2));
        const diff = element('span', `stat-delta ${delta > 0 ? 'positive' : delta < 0 ? 'negative' : 'neutral'}`, delta === 0 ? '—' : `${delta > 0 ? '+' : '−'}${Math.abs(delta)}`);
        diff.setAttribute('aria-label', `${delta > 0 ? 'mais' : 'menos'} ${Math.abs(delta)} comparado à arma equipada`); value.append(diff);
      }
      row.append(value); stats.append(row);
    }
    card.append(stats);
    const material = ITEMS[weapon.material];
    card.append(element('div', 'weapon-material', `${material?.name || weapon.material} · ${weapon.staminaCost} stamina por golpe`));
    if (weapon.passive) { const passive = element('p', 'weapon-passive'); passive.append(element('strong', '', 'Traço · '), document.createTextNode(weapon.passive)); card.append(passive); }
    const skill = element('p', 'weapon-skill'); skill.append(element('strong', '', 'Q · '), document.createTextNode(`${weapon.skill.name} · ${(weapon.skillCooldown / 1000).toFixed(1)}s de recarga`)); card.append(skill);
    card.append(element('p', 'item-lore', weapon.lore));
    if (current && current.id !== weapon.id) card.append(element('p', 'comparison-note', `Comparação com ${current.name}`));
    if (actions) {
      const button = element('button', 'equip-button', equipped === id ? 'Desequipar arma' : 'Equipar arma'); button.type = 'button'; button.dataset.equip = id;
      button.addEventListener('click', () => actions.equip(equipped === id ? null : weapon.id)); card.append(button);
    }
  } else {
    card.append(element('p', 'item-lore', item.description), element('p', 'item-quantity', `${quantity} ${quantity === 1 ? 'unidade na bolsa' : 'unidades na bolsa'}`));
    if (id === 'potion' && actions) { const use = element('button', 'equip-button', 'Usar poção · R'); use.type = 'button'; use.addEventListener('click', actions.use); card.append(use); }
  }
  return card;
}
