import { CONFIG } from '../../shared/config.js';
import type { ItemId, ItemStack } from '../../shared/types.js';

/** All-or-nothing capacity checks avoid losing rewards in a full inventory. */
export function addItem(inventory: ItemStack[], itemId: ItemId, quantity = 1): boolean {
  if (!Number.isSafeInteger(quantity) || quantity <= 0) return false;
  const room = inventory.filter(s => s.itemId === itemId).reduce((n, s) => n + CONFIG.inventory.maxStack - s.quantity, 0)
    + (CONFIG.inventory.slots - inventory.length) * CONFIG.inventory.maxStack;
  if (room < quantity) return false;
  for (const stack of inventory) {
    if (stack.itemId !== itemId) continue;
    const added = Math.min(quantity, CONFIG.inventory.maxStack - stack.quantity);
    stack.quantity += added;
    quantity -= added;
  }
  while (quantity > 0) {
    const added = Math.min(quantity, CONFIG.inventory.maxStack);
    inventory.push({ itemId, quantity: added });
    quantity -= added;
  }
  return true;
}

export function removeItem(inventory: ItemStack[], itemId: ItemId, quantity = 1): boolean {
  if (!Number.isSafeInteger(quantity) || quantity <= 0 || countItem(inventory, itemId) < quantity) return false;
  for (let i = inventory.length - 1; i >= 0 && quantity; i--) {
    const stack = inventory[i];
    if (stack.itemId !== itemId) continue;
    const removed = Math.min(quantity, stack.quantity);
    stack.quantity -= removed;
    quantity -= removed;
    if (!stack.quantity) inventory.splice(i, 1);
  }
  return true;
}

export function countItem(inventory: ItemStack[], itemId: ItemId): number {
  return inventory.filter(s => s.itemId === itemId).reduce((n, s) => n + s.quantity, 0);
}
