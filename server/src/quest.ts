import { CONFIG } from '../../shared/config.js';
import type { PlayerState } from '../../shared/types.js';
import { countItem } from './inventory.js';

export function updateQuest(player: PlayerState): void {
  const q = player.quest;
  if (q.status !== 'ACTIVE' && q.status !== 'OBJECTIVE_COMPLETE') return;
  q.fragment ||= countItem(player.inventory, 'fragment') > 0;
  if (q.investigated && q.kills >= CONFIG.quest.requiredKills && q.fragment) q.status = 'OBJECTIVE_COMPLETE';
}

export function guardDialogue(player: PlayerState): { text: string; completed: boolean } {
  updateQuest(player);
  switch (player.quest.status) {
    case 'NOT_STARTED':
      player.quest.status = 'ACTIVE';
      updateQuest(player);
      return { text: 'Criaturas despertaram nas ruínas. Investigue o lugar, derrote 3 Sentinelas e encontre um Fragmento Antigo. Volte a mim: o caminho ao Santuário precisa de alguém preparado.', completed: false };
    case 'ACTIVE':
      return { text: `Ecos das Ruínas: investigar ${player.quest.investigated ? '✓' : '—'} · Sentinelas ${player.quest.kills}/${CONFIG.quest.requiredKills} · Fragmento ${player.quest.fragment ? '✓' : '—'}. Volte quando reunir as pistas.`, completed: false };
    case 'OBJECTIVE_COMPLETE':
      player.quest.status = 'COMPLETED';
      player.coins += CONFIG.quest.rewardCoins;
      return { text: `Esses ecos pertencem ao Guardião do Vale. O caminho ao Santuário está liberado. Receba ${CONFIG.quest.rewardCoins} moedas. Leve companhia: ele muda de tática quando ferido.`, completed: true };
    case 'COMPLETED':
      return { text: 'O Santuário está aberto. O círculo dourado anuncia o golpe no chão: pule ou use dash. Aparar a sequência de golpes pode salvar todo o grupo.', completed: false };
  }
}
