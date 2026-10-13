import { PresentationFlow } from './presentation-flow.js';
import { PresentationSettings } from './presentation-settings.js';
import { PresentationLab } from './presentation-lab.js';
import type { ConnectionStage, SavedProfile, AnimationLabCommand, AnimationLabTelemetry } from './presentation-types.js';
import { WorldMap } from './world-map.js';
import { ANIMATIONS } from '../../shared/animation-data.js';
import { CONFIG } from '../../shared/config';
import { ITEMS } from '../../shared/items';
import { REGIONS } from '../../shared/world';
import type { Action, ClientMessage, ItemId, PlayerState, RegionId, ServerMessage, WorldSnapshot } from '../../shared/types';
import { CATEGORIES, WEAPON_LIST } from '../../shared/weapons.js';
import type { WeaponId } from '../../shared/weapon-types.js';
import { itemCard, itemIcon, RARITIES, weaponFor } from './itemPresentation.js';
import { loadSettings, normalizeSettings, type ClientSettings } from './settings.js';

interface Callbacks {
  cancelConnection?:()=>void; uiSound?:()=>void; lab?:(command:AnimationLabCommand)=>void;
  previewAnimation?: (name:string|null)=>void;
  login: (name: string) => void;
  action: (action: Action) => void;
  chat: (text: string) => void;
  settings: (sound: boolean) => void;
  dev: (command: ClientMessage & { type: 'dev' }) => void;
  debug: (enabled: boolean) => void;
  logout: () => void;
  equip: (id: WeaponId | null) => void;
  preferences: (settings: ClientSettings) => void;
}

const keys = [ ['A D', 'Mover'], ['ESPAÇO', 'Pular'], ['SHIFT', 'Dash'], ['MOUSE 1', 'Atacar'], ['MOUSE 2', 'Parry'], ['Q', 'Habilidade'], ['E', 'Interagir'], ['I', 'Inventário'], ['R', 'Poção'], ['ENTER', 'Chat'], ['CTRL', 'Caminhar'], ['M', 'Atlas do mundo'], ['ESC', 'Menu'] ];
const mapNames: Record<RegionId, string> = { forest: 'Floresta', cave: 'Caverna', village: 'Vila', ruins: 'Ruínas', arena: 'Santuário', elyra:'Elyra' };

/** DOM presentation only. All progression and gameplay changes are requests to the server. */
export class GameUI {
  private readonly app: HTMLElement;
  private atlas!:WorldMap;
  private flow!:PresentationFlow;
  private settingsPanel!:PresentationSettings;
  private lab!:PresentationLab;
  private previousStamina=100;
  private cooldownReady:Record<string,boolean>={};
  private playerId = '';
  private player: PlayerState | null = null;
  private loggedIn = false;
  private selectedItem: ItemId | null = null;
  private inventoryKey = '';
  private questKey = '';
  private region: RegionId | null = null;
  private soundSynced = false;
  private fps = 0;
  private refs = new Map<string, HTMLElement>();
  private preferences = loadSettings();
  private previousHp = 0;
  private lastEquipment: WeaponId | null | undefined;
  private encounterTimer = 0;
  private lootTimers = new Set<ReturnType<typeof setTimeout>>();

  constructor(private callbacks: Callbacks) {
    this.app = document.querySelector<HTMLElement>('#app')!;
    this.app.innerHTML = `
      <main id="game" aria-label="Mundo de Narulem"></main>
      <section id="login-screen" class="login-screen">
        <header class="login-header"><a class="wordmark" href="#" aria-label="Narulem">N<span class="wordmark-line"></span></a><span class="edition">VERSÃO JOGÁVEL DE TESTES <b>0.1</b></span><span class="online-tag"><i></i> MULTIPLAYER LOCAL</span></header>
        <div class="login-content">
          <div class="hero-copy"><div class="eyebrow"><span></span> VALE DO INÍCIO</div><h1>NARULEM</h1><p class="hero-description">Todo grande mundo começa<br>com uma primeira jornada.</p>
            <form id="login-form" class="login-form"><label for="player-name">COMO O VALE DEVE CHAMAR VOCÊ?</label><div class="name-wrap"><span aria-hidden="true">✦</span><input id="player-name" name="player" autocomplete="nickname" minlength="3" maxlength="16" required pattern="[A-Za-zÀ-ÖØ-öø-ÿ0-9_]{3,16}" placeholder="Nome do viajante" aria-describedby="login-status"></div><button id="login-button" class="primary-button" type="submit"><span>Entrar no vale</span><span aria-hidden="true">⟶</span></button><p id="login-status" class="login-status" role="status">3–16 caracteres. Seu progresso fica salvo neste servidor.</p></form>
            <div class="hero-controls"><span><kbd>A</kbd><kbd>D</kbd> explorar</span><span><kbd>SHIFT</kbd> dash</span><span><kbd>E</kbd> interagir</span></div>
            <p class="touch-intro">Controles de toque disponíveis durante a jornada.</p>
          </div>
          <aside class="login-art" aria-hidden="true"><div class="art-orbit orbit-outer"></div><div class="art-orbit orbit-inner"></div><div class="art-cardinal cardinal-n">N</div><div class="art-cardinal cardinal-s">S</div><div class="art-cardinal cardinal-w">O</div><div class="art-cardinal cardinal-e">L</div><div class="vale-sigil"><i></i><i></i><i></i><span>✦</span></div><p>HÁ ECOS QUE SÓ SE OUVEM<br>QUANDO A JORNADA COMEÇA.</p><span class="art-coordinate">23° 08′ N &nbsp; · &nbsp; 01° 01′ L</span></aside>
        </div>
        <footer class="login-footer"><span>UM MUNDO A DESCOBRIR. <b>JUNTOS.</b></span><span class="login-footer-right">EXPLORAÇÃO <i>·</i> COMBATE DE AÇÃO <i>·</i> SEGREDOS</span></footer>
      </section>

      <div id="hud" class="hud hidden">
        <section class="player-frame panel" aria-label="Personagem"><div class="player-emblem" aria-hidden="true">✦</div><div class="player-vitals"><div class="player-name-line"><strong id="hud-name">Viajante</strong><span class="level-label">VIAJANTE</span></div><div class="meter health-meter" role="meter" aria-label="Vida" aria-valuemin="0" aria-valuemax="120"><div id="health-fill" class="meter-fill"></div><span id="health-label">120 / 120</span></div><div class="meter stamina-meter" role="meter" aria-label="Stamina" aria-valuemin="0" aria-valuemax="100"><div id="stamina-fill" class="meter-fill"></div></div></div></section>
        <section class="region-heading"><div class="region-eyebrow">NARULEM <span>✦</span> EXPLORAÇÃO</div><h2 id="region-name">Vale do Início</h2><p id="region-subtitle">VILA • UM LUGAR PARA RECOMEÇAR</p></section>
        <nav class="hud-tools" aria-label="Menu do jogo"><button id="inventory-toggle" title="Inventário (I)" aria-label="Abrir inventário">▦<kbd>I</kbd></button><button id="map-toggle" title="Mapa do vale" aria-label="Abrir mapa">⌖</button><button id="menu-toggle" title="Menu (Esc)" aria-label="Abrir menu">☰<kbd>ESC</kbd></button><div class="network-status"><i></i><span id="online-count">1 viajante</span><span id="ping-value">— ms</span></div></nav>
        <aside id="quest-panel" class="quest-panel panel"><div class="section-label"><span>DIÁRIO DE JORNADA</span><span aria-hidden="true">◇</span></div><h3 id="quest-title">Um novo começo</h3><div id="quest-objectives"></div></aside>
        <section id="boss-frame" class="boss-frame hidden"><div class="boss-heading"><span>GUARDIÃO DO VALE</span><span id="boss-phase">FASE I</span></div><div class="boss-meter"><div id="boss-fill"></div></div><div id="boss-detail" class="boss-detail">Encontro cooperativo · 2–4 viajantes</div></section>
        <div class="lower-hud"><section id="chat-panel" class="chat-panel"><button id="chat-toggle" class="chat-heading" aria-expanded="true"><span><i></i> VALE · CHAT GLOBAL</span><span id="chat-chevron">⌄</span></button><div id="chat-body"><div id="chat-messages" class="chat-messages" role="log" aria-live="polite"><p class="chat-system">O vale escuta. Pressione Enter para conversar.</p></div><form id="chat-form"><input id="chat-input" maxlength="180" autocomplete="off" placeholder="Enter para conversar…" aria-label="Mensagem global"><button type="submit" title="Enviar" aria-label="Enviar mensagem">↗</button></form></div></section></div>
        <section class="action-bar" aria-label="Ações"><button class="action-slot weapon-slot" data-action="attack" title="Espada de Teste · ataque básico (mouse esquerdo)"><kbd>M1</kbd><span class="action-symbol">⚔</span><span class="action-name">Espada</span></button><button class="action-slot" data-action="parry" title="Parry · mouse direito"><kbd>M2</kbd><span class="action-symbol">◇</span><span class="action-name">Parry</span><span class="cooldown-shade" id="parry-shade"></span><span class="cooldown-time" id="parry-time"></span></button><span class="action-divider"></span><button class="action-slot" data-action="dash" title="Dash · Shift"><kbd>SHIFT</kbd><span class="action-symbol">»</span><span class="action-name">Dash</span><span class="cooldown-shade" id="dash-shade"></span><span class="cooldown-time" id="dash-time"></span></button><button class="action-slot skill-slot" data-action="skill" title="Corte de Luz · Q"><kbd>Q</kbd><span class="action-symbol">✧</span><span class="action-name">Corte de luz</span><span class="cooldown-shade" id="skill-shade"></span><span class="cooldown-time" id="skill-time"></span></button><button class="action-slot potion-slot" data-action="potion" title="Poção Simples · R"><kbd>R</kbd><span class="action-symbol">♥</span><span class="action-name">Poção <b id="potion-count">0</b></span><span class="cooldown-shade" id="potion-shade"></span><span class="cooldown-time" id="potion-time"></span></button></section>
        <div class="interaction-hint"><kbd>E</kbd><span>Interagir <small>NPCs · passagens · minérios</small></span></div>
        <div id="touch-controls" aria-label="Controles de toque"><div id="joystick" aria-label="Mover"><div id="joystick-knob"></div></div><div class="touch-actions"><button data-action="interact" aria-label="Interagir">E<span>Interagir</span></button><button data-action="skill" aria-label="Habilidade">✧<span>Corte</span></button><button data-action="parry" aria-label="Parry">◇<span>Parry</span></button><button data-action="dash" aria-label="Dash">»<span>Dash</span></button><button data-action="jump" aria-label="Pular">↑<span>Pular</span></button><button data-action="attack" class="touch-attack" aria-label="Atacar">⚔<span>Atacar</span></button></div></div>
        <details id="dev-panel" class="dev-panel hidden"><summary>DEV <span id="dev-stats">0 FPS</span></summary><div class="dev-content"><label><input id="debug-toggle" type="checkbox"> Colisões e IDs</label><div class="dev-regions">${Object.entries(mapNames).map(([id, name]) => `<button data-dev="teleport" data-region="${id}">${name}</button>`).join('')}</div><button data-dev="resetQuest">Resetar quest</button><button data-dev="spawnEnemy">Criar inimigo</button><button data-dev="spawnBoss">Reiniciar boss</button><button data-dev="giveItem" data-item="potion">+ Poções</button></div></details>
      </div>

      <div id="inventory-modal" class="modal-backdrop hidden"><section class="modal inventory-modal" role="dialog" aria-modal="true" aria-labelledby="inventory-title"><header class="modal-header"><div><span class="eyebrow">SEUS PERTENCES</span><h2 id="inventory-title">Inventário</h2></div><button class="close-button" data-close="inventory-modal" aria-label="Fechar inventário">×</button></header><div class="inventory-meta"><span><b id="slot-count">0</b> / 48 espaços</span><span class="coin-counter">✧ <b id="coin-count">0</b> moedas</span></div><div id="inventory-grid" class="inventory-grid"></div><div id="item-detail" class="item-detail"><div class="item-detail-icon">◇</div><div><h3>A história que você carrega</h3><p>Selecione um item para ver seus detalhes.</p></div></div><footer class="modal-footer"><span>ESPADA DE TESTE <b>EQUIPADA</b></span><span><kbd>I</kbd> ou <kbd>ESC</kbd> fechar</span></footer></section></div>
      <div id="menu-modal" class="modal-backdrop hidden"><section class="modal menu-modal" role="dialog" aria-modal="true" aria-labelledby="menu-title"><header class="modal-header"><div><span class="eyebrow">UMA PAUSA NA JORNADA</span><h2 id="menu-title">O vale continua vivo</h2></div><button class="close-button" data-close="menu-modal" aria-label="Fechar menu">×</button></header><p class="menu-note">O mundo online continua enquanto este menu está aberto.</p><div class="menu-tabs" role="tablist"><button class="active" data-tab="map" role="tab" aria-selected="true">Mapa do vale</button><button data-tab="controls" role="tab" aria-selected="false">Controles</button><button data-tab="settings" role="tab" aria-selected="false">Ajustes</button></div><div id="tab-map" class="menu-tab"><div class="world-map" aria-label="Mapa: floresta ao norte, caverna a oeste, ruínas a leste, santuário ao sul da vila"><span class="map-cross vertical"></span><span class="map-cross horizontal"></span>${(['forest','cave','village','ruins','arena'] as const).map(id => `<div class="map-region map-${id}" data-map-region="${id}"><span>${id === 'village' ? '⌂' : id === 'forest' ? '♧' : id === 'arena' ? '✦' : id === 'cave' ? '◇' : '▥'}</span><strong>${mapNames[id]}</strong><small>${id === 'arena' ? 'Acesso pela quest' : id === 'village' ? 'Ponto de retorno' : 'Explorar'}</small></div>`).join('')}</div><p class="map-legend"><span>◆</span> Você está aqui <i>·</i> Interaja com as passagens para viajar</p></div><div id="tab-controls" class="menu-tab hidden"><div class="controls-grid">${keys.map(([key, description])=>`<div><span>${description}</span><kbd>${key}</kbd></div>`).join('')}</div><p class="controls-tip">Ataque na direção do cursor. No toque, ataque na direção em que está olhando. Um parry no último instante recupera stamina.</p></div><div id="tab-settings" class="menu-tab hidden"><label class="setting-row"><div><strong>Áudio do vale</strong><small>Efeitos originais de combate e exploração.</small></div><input type="checkbox" id="sound-toggle" checked></label><div class="save-note"><span>◇</span><p>Seu inventário, descobertas e progresso são salvos automaticamente pelo servidor.</p></div><button id="logout-button" class="secondary-button">Sair para o início</button></div><footer class="modal-footer"><span>NARULEM <b>VERSÃO 0.1</b></span><span><kbd>ESC</kbd> voltar à jornada</span></footer></section></div>
      <div id="dialogue-panel" class="dialogue-panel hidden" role="dialog" aria-labelledby="dialogue-title"><div class="dialogue-portrait" aria-hidden="true">✦</div><div class="dialogue-content"><span class="eyebrow">VOZES DO VALE</span><h2 id="dialogue-title"></h2><p id="dialogue-text"></p><button id="dialogue-close"><kbd>E</kbd> Continuar <span>⟶</span></button></div><button class="close-button" data-close="dialogue-panel" aria-label="Fechar diálogo">×</button></div>
      <div id="death-overlay" class="death-overlay hidden"><div class="death-sigil">✧</div><span class="eyebrow">SUA JORNADA CONTINUA</span><h2>O vale guarda seu retorno.</h2><p>Você voltará à vila em <b id="respawn-count">3</b>s.</p><small>Seus itens e descobertas permanecem com você.</small></div>
      <div id="toast-container" class="toast-container" role="status" aria-live="polite"></div>
      <div id="connection-banner" class="connection-banner hidden" role="status"></div>`;
    this.mountBetaUI();
    this.settingsPanel=new PresentationSettings(this.app.querySelector('#tab-settings')!,this.preferences,value=>{this.applyPreferences(value);this.callbacks.preferences(this.preferences);},text=>this.toast(text));
    this.app.querySelector('#menu-modal .modal-footer')!.insertAdjacentHTML('beforebegin','<div class="pause-actions"><button id="resume-button" class="secondary-button">Voltar à jornada</button><button id="logout-button" class="secondary-button">Menu principal</button></div>');
    this.flow=new PresentationFlow(this.app.querySelector('#login-screen')!,{settings:()=>this.openSettings(),controls:()=>this.openSettings('controls'),cancel:()=>this.callbacks.cancelConnection?.(),feedback:()=>this.callbacks.uiSound?.()});
    this.lab=new PresentationLab(this.app,this.callbacks.lab);
    this.app.querySelector('.dev-content')!.insertAdjacentHTML('afterbegin','<button id="open-animation-lab">Animation Lab · prévia local</button>');
    this.app.querySelectorAll<HTMLElement>('[id]').forEach(el => this.refs.set(el.id, el));
    this.atlas=new WorldMap(this.el('tab-map'));
    this.bind();
    this.renderInventory();
    this.applyPreferences(this.preferences);
    try { (this.el('player-name') as HTMLInputElement).value = localStorage.getItem('narulem-name') || ''; } catch { /* Private browsing can disable storage. */ }
  }

  private el(id: string): HTMLElement { return this.refs.get(id)!; }
  private visible(id: string): boolean { return !this.el(id).classList.contains('hidden'); }
  private toggle(id: string, show: boolean): void { this.el(id).classList.toggle('hidden', !show); if (id === 'inventory-modal' && !show) this.el('item-tooltip').classList.add('hidden'); }
  private text(id: string, value: string): void { if (this.el(id).textContent !== value) this.el(id).textContent = value; }

  private mountBetaUI(): void {
    const find = (selector: string) => this.app.querySelector<HTMLElement>(selector)!;
    find('[data-tab="map"]').textContent='Atlas do mundo';
    find('.menu-modal').classList.add('atlas-open');
    find('#map-toggle').title='Atlas do mundo (M)';
    find('.region-heading').insertAdjacentHTML('beforeend','<small id="weather-label" class="weather-label"></small>');
    find('#quest-panel').insertAdjacentHTML('afterbegin','<button id="quest-collapse" aria-expanded="false" aria-label="Expandir diário">◇ Diário <span>+</span></button>');
    find('.edition').innerHTML = 'CRÔNICAS DO PRIMEIRO VALE <b>BETA 0.4</b>';
    find('.hero-description').innerHTML = 'O bosque guarda memórias.<br>O horizonte, novos caminhos.';
    find('.vale-sigil').innerHTML = '<img src="/assets/ui/emblem.png" alt="" width="128" height="128">';
    find('.login-art').insertAdjacentHTML('beforeend', '<span class="login-chapter">CAPÍTULO I</span>');
    find('.player-emblem').innerHTML = '<img src="/assets/ui/portrait.png" alt="" width="64" height="80">';
    find('.stamina-meter').insertAdjacentHTML('beforeend', '<span id="stamina-label">100</span>');
    find('.weapon-slot').innerHTML = '<kbd>M1</kbd><img id="equipped-icon" class="pixel-icon action-weapon-icon" src="/assets/icons/sword.png" alt=""><span class="action-name">Arma</span>';
    find('.action-bar').insertAdjacentHTML('afterbegin', '<div class="equipped-caption"><span>ARMAMENTO</span><strong id="equipped-name">Espada de Teste</strong></div>');
    find('.skill-slot .action-name').id = 'skill-name';
    find('.potion-slot .action-symbol').replaceChildren(itemIcon('potion'));
    const inventory = find('.inventory-modal');
    find('#inventory-title').textContent = 'Bolsa do viajante';
    find('#inventory-modal .eyebrow').textContent = 'CRÔNICA DOS SEUS ACHADOS';
    const book = document.createElement('div'); book.className = 'inventory-book';
    const bag = document.createElement('section'); bag.className = 'inventory-bag';
    const rack = document.createElement('div'); rack.className = 'equipped-rack';
    rack.innerHTML = '<div class="equipped-rack-icon"><img id="rack-icon" class="pixel-icon" src="/assets/icons/sword.png" alt=""></div><div><span>NA SUA MÃO</span><strong id="rack-name">Nenhuma arma</strong><small id="rack-category">Selecione uma arma na bolsa</small></div><button id="inspect-equipped" title="Inspecionar arma equipada" aria-label="Inspecionar arma equipada">◇</button>';
    bag.append(rack, find('.inventory-meta'), find('#inventory-grid'));
    const detail = find('#item-detail'); detail.innerHTML = '<div class="empty-item-detail"><img src="/assets/ui/emblem.png" alt=""><h3>Todo objeto guarda uma história.</h3><p>Escolha um item da bolsa para conhecer sua origem e comparar seus atributos.</p><span>48 ESPAÇOS · INÚMERAS DESCOBERTAS</span></div>';
    book.append(bag, detail); inventory.insertBefore(book, inventory.querySelector('.modal-footer'));
    find('#inventory-modal .modal-footer>span').innerHTML = '<span id="equipped-footer">O que você encontra, permanece.</span>';
    find('#menu-modal .modal-footer>span').innerHTML = 'NARULEM <b>BETA 0.4</b>';
    const range = (key: keyof ClientSettings, label: string, description: string, max = 100, min = 0) => `<label class="preference-row"><span><strong>${label}</strong><small>${description}</small></span><div class="preference-control"><input id="setting-${key}" data-preference="${key}" type="range" min="${min}" max="${max}" step="1"><output id="value-${key}"></output></div></label>`;
    find('#tab-settings').innerHTML = `<div class="settings-heading">ÁUDIO</div><label class="setting-row sound-switch"><div><strong>Sons do vale</strong><small>Ativa música e efeitos desta jornada.</small></div><input type="checkbox" id="sound-toggle" checked></label>${range('masterVolume','Volume geral','Todas as paisagens sonoras.')}${range('musicVolume','Música','Temas do vale e do Guardião.')}${range('sfxVolume','Efeitos','Armas, passos e sinais do mundo.')}<div class="settings-heading">CONFORTO VISUAL</div>${range('screenShake','Impacto da câmera','Reduza a vibração durante o combate.')}${range('flashIntensity','Intensidade dos flashes','Brilhos de golpes e parries.')}${range('uiScale','Escala da interface','Ajuste a leitura ao seu conforto.',130,85)}<label class="preference-row"><span><strong>Qualidade dos efeitos</strong><small>As regras do combate são sempre iguais.</small></span><select id="setting-vfxQuality"><option value="auto">Adaptativa</option><option value="low">Leve</option><option value="medium">Equilibrada</option><option value="high">Completa</option></select></label><div class="settings-actions"><button id="fullscreen-button" class="secondary-button">Tela cheia</button><button id="logout-button" class="secondary-button">Sair para o início</button></div><p class="preferences-note">Preferências salvas neste navegador. Seu progresso fica salvo no servidor.</p>`;
    find('#dev-panel summary').firstChild!.textContent = 'WEAPON LAB ';
    find('.dev-content').insertAdjacentHTML('afterbegin', `<label class="lab-weapon-label" for="lab-weapon">Arsenal de testes · 30 armas</label><select id="lab-weapon">${Object.entries(CATEGORIES).map(([category, label]) => `<optgroup label="${label}">${WEAPON_LIST.filter(w => w.category === category).map(w => `<option value="${w.id}">${w.name}</option>`).join('')}</optgroup>`).join('')}</select><button id="lab-equip">Experimentar arma</button><pre id="lab-frame">Selecione uma arma para observar os tempos do combo.</pre>`);
    find('.dev-content').insertAdjacentHTML('beforeend', '<button data-dev="restore">Restaurar HP / stamina</button>');
    find('.dev-content').insertAdjacentHTML('beforeend',`<label for="lab-animation">Animação local · apenas visual</label><select id="lab-animation"><option value="">Automática</option>${Object.keys(ANIMATIONS).map(name=>`<option value="${name}">${name}</option>`).join('')}</select><label for="lab-weather">Clima desta região</label><select id="lab-weather"><option value="clear">Céu aberto</option><option value="rain">Chuva</option><option value="mist">Névoa</option><option value="wind">Vento</option></select><button id="lab-weather-apply">Aplicar clima por 2 min</button><button id="lab-atlas">Abrir atlas</button>`);
    this.app.insertAdjacentHTML('beforeend', '<aside id="item-tooltip" class="item-tooltip hidden" role="tooltip"></aside><div id="encounter-banner" class="encounter-banner hidden"><span id="encounter-caption">UM ECO DESPERTA</span><h2 id="encounter-title">Guardião do Vale</h2><p id="encounter-description">O santuário reconhece seus passos.</p></div>');
  }

  private bind(): void {
    this.el('login-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = (this.el('player-name') as HTMLInputElement).value.trim();
      if (name.length < 3 || name.length > 16 || !/^[A-Za-zÀ-ÖØ-öø-ÿ0-9_]+$/.test(name)) { this.text('login-status', 'Use 3–16 letras, números ou sublinhado.'); return; }
      try { localStorage.setItem('narulem-name', name); } catch { /* Login still works without browser storage. */ }
      (this.el('login-button') as HTMLButtonElement).disabled = true;
      this.text('login-status', 'Conectando ao vale…');
      this.callbacks.login(name);
    });
    this.app.querySelectorAll<HTMLButtonElement>('.action-bar [data-action]').forEach(button => button.addEventListener('click', () => { if (this.loggedIn) this.callbacks.action(button.dataset.action as Action); }));
    this.el('open-animation-lab').addEventListener('click',()=>this.lab.show());
    this.el('resume-button').addEventListener('click',()=>{this.toggle('menu-modal',false);this.flow.restoreFocus();});
    this.el('inventory-toggle').addEventListener('click', () => this.toggleInventory());
    this.el('menu-toggle').addEventListener('click', () => this.toggleMenu());
    this.el('map-toggle').addEventListener('click', () => this.toggleMap());
    this.el('lab-atlas').addEventListener('click',()=>this.toggleMap());
    this.el('lab-animation').addEventListener('change',()=>{this.callbacks.previewAnimation?.((this.el('lab-animation') as HTMLSelectElement).value||null);(document.activeElement as HTMLElement)?.blur();});
    this.el('lab-weather-apply').addEventListener('click',()=>{if(this.player)this.callbacks.dev({type:'dev',command:'forceWeather',region:this.player.region,weather:(this.el('lab-weather') as HTMLSelectElement).value as import('../../shared/types.js').EnvironmentKind});});
    this.el('quest-collapse').addEventListener('click',()=>{const open=this.el('quest-panel').classList.toggle('diary-expanded');this.el('quest-collapse').setAttribute('aria-expanded',String(open));});
    this.el('logout-button').addEventListener('click', () => this.callbacks.logout());
    this.app.querySelectorAll<HTMLButtonElement>('[data-close]').forEach(button => button.addEventListener('click', () => this.toggle(button.dataset.close!, false)));
    for (const id of ['inventory-modal', 'menu-modal']) this.el(id).addEventListener('click', e => { if (e.target === this.el(id)) this.toggle(id, false); });
    this.el('dialogue-close').addEventListener('click', () => this.toggle('dialogue-panel', false));
    this.app.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(button => button.addEventListener('click', () => this.selectTab(button.dataset.tab!)));
    this.el('sound-toggle').addEventListener('change', e => this.callbacks.settings((e.target as HTMLInputElement).checked));
    this.el('lab-equip').addEventListener('click', () => this.callbacks.dev({ type: 'dev', command: 'weaponLab', itemId: (this.el('lab-weapon') as HTMLSelectElement).value as WeaponId }));
    this.el('inspect-equipped').addEventListener('click', () => { if (this.player?.equippedWeapon) { this.selectedItem = this.player.equippedWeapon; this.renderInventory(); } });
    this.el('debug-toggle').addEventListener('change', e => this.callbacks.debug((e.target as HTMLInputElement).checked));
    this.app.querySelectorAll<HTMLButtonElement>('[data-dev]').forEach(button => button.addEventListener('click', () => this.callbacks.dev({ type: 'dev', command: button.dataset.dev as Extract<ClientMessage,{ type: 'dev' }>['command'], region: button.dataset.region as RegionId | undefined, itemId: button.dataset.item as ItemId | undefined })));
    this.el('chat-toggle').addEventListener('click', () => this.setChat(!this.visible('chat-body')));
    this.el('chat-form').addEventListener('submit', e => {
      e.preventDefault();
      const input = this.el('chat-input') as HTMLInputElement;
      const value = input.value.trim();
      if (value) this.callbacks.chat(value.slice(0, CONFIG.chat.maxLength));
      input.value = ''; input.blur();
    });
    this.el('chat-input').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); (e.target as HTMLInputElement).blur(); } });
    document.addEventListener('keydown', e => {
      if (this.lab.open && e.key==='Escape'){this.lab.close();e.preventDefault();e.stopImmediatePropagation();return;}
      if (e.key === 'Escape') {
        for (const id of ['dialogue-panel', 'inventory-modal', 'menu-modal']) if (this.visible(id)) { this.toggle(id, false); this.flow.restoreFocus(); e.preventDefault(); e.stopImmediatePropagation(); return; }
      }
      const active = document.activeElement;
      const typing = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement || active instanceof HTMLSelectElement;
      if(!typing&&this.visible('menu-modal')&&e.code==='KeyM'){this.toggle('menu-modal',false);e.preventDefault();e.stopImmediatePropagation();return;}
      if (!typing && this.visible('dialogue-panel') && (e.code === 'KeyE' || e.key === 'Enter')) { this.toggle('dialogue-panel', false); e.preventDefault(); e.stopImmediatePropagation(); }
      if (!typing && this.visible('inventory-modal') && (e.code === 'KeyI' || e.code === 'Tab')) { this.toggle('inventory-modal', false); e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
  }

  welcome(playerId: string, dev: boolean): void {
    this.playerId = playerId; this.loggedIn = true; this.soundSynced = false;
    this.player = null; this.selectedItem = null; this.inventoryKey = ''; this.questKey = ''; this.region = null;
    this.lastEquipment = undefined; this.previousHp = 0;
    this.renderInventory();
    this.text('hud-name', (this.el('player-name') as HTMLInputElement).value.trim());
    this.text('quest-title', 'Um novo começo'); this.el('quest-objectives').replaceChildren();
    this.text('coin-count', '0'); this.text('potion-count', '0'); this.toggle('boss-frame', false);
    this.setChat(!document.body.classList.contains('touch'));
    this.toggle('dev-panel', dev); this.toggle('connection-banner', false);
    (document.activeElement as HTMLElement | null)?.blur();
  }

  showLogin(error?: string): void {
    this.loggedIn = false;
    this.toggle('login-screen', true); this.toggle('hud', false);
    for (const id of ['inventory-modal', 'menu-modal', 'dialogue-panel', 'death-overlay', 'connection-banner', 'encounter-banner', 'item-tooltip']) this.toggle(id, false);
    window.clearTimeout(this.encounterTimer);
    (this.el('login-button') as HTMLButtonElement).disabled = false;
    this.text('login-status', error || '3–16 caracteres. Seu progresso fica salvo neste servidor.');
    this.lab.close();this.flow.showMenu(error);
  }

  update(world: WorldSnapshot, playerId: string, ping: number): void {
    const player = world.players.find(p => p.id === playerId);
    if (!player) return;
    const oldInventory = this.player?.inventory;
    this.player = player;
    this.atlas.update(player,world);
    this.text('weather-label',({clear:'Céu aberto',rain:'Chuva nas veredas',mist:'Névoa entre as raízes',wind:'Vento nas copas'})[world.environments.find(e=>e.region===player.region)?.kind||'clear']);
    this.el('stamina-fill').classList.toggle('recovering',player.stamina>this.previousStamina&&player.stamina<100);this.previousStamina=player.stamina;
    if (this.previousHp > player.hp) this.pulse(this.el('health-fill').parentElement!, '#e8a59b');
    this.previousHp = player.hp;
    this.text('hud-name', player.name);
    this.el('health-fill').style.width = `${Math.max(0, player.hp / player.maxHp * 100)}%`;
    this.el('stamina-fill').style.width = `${Math.max(0, player.stamina / CONFIG.player.stamina * 100)}%`;
    this.el('health-fill').parentElement!.setAttribute('aria-valuenow', String(player.hp));
    this.el('stamina-fill').parentElement!.setAttribute('aria-valuenow', String(Math.round(player.stamina)));
    this.text('health-label', `${Math.ceil(player.hp)} / ${player.maxHp}`);
    this.text('stamina-label', `${Math.floor(player.stamina)} ST`);
    this.el('stamina-fill').parentElement!.classList.toggle('stamina-low', player.stamina < CONFIG.dash.cost);
    this.text('online-count', `${world.players.length} ${world.players.length === 1 ? 'viajante' : 'viajantes'}`);
    this.text('ping-value', `${Math.max(0, Math.round(ping))} ms`);
    if (this.region !== player.region) {
      this.region = player.region;
      this.text('region-name', REGIONS[player.region].name);
      this.text('region-subtitle', REGIONS[player.region].subtitle);
      this.app.querySelectorAll<HTMLElement>('[data-map-region]').forEach(el => el.classList.toggle('current', el.dataset.mapRegion === player.region));
    }
    if (!this.soundSynced) { (this.el('sound-toggle') as HTMLInputElement).checked = player.settings.sound; this.soundSynced = true; }
    const weapon = weaponFor(player.equippedWeapon);
    const durations = { dash: CONFIG.dash.cooldown, parry: CONFIG.parry.cooldown, skill: weapon?.skillCooldown || CONFIG.combat.skillCooldown, potion: CONFIG.potion.cooldown };
    for (const kind of ['dash', 'parry', 'skill', 'potion'] as const) {
      const remaining = Math.max(0, player.cooldowns[kind] - world.time);
      this.el(`${kind}-shade`).style.height = `${Math.min(100, remaining / durations[kind] * 100)}%`;
      this.el(`${kind}-shade`).style.setProperty('--cooldown-turn', `${Math.min(1, remaining / durations[kind])}turn`);
      const ready=remaining===0;if(ready&&this.cooldownReady[kind]===false)this.pulse(this.el(`${kind}-shade`).parentElement!,'#bfd4a5');this.cooldownReady[kind]=ready;
      this.el(`${kind}-shade`).parentElement!.classList.toggle('on-cooldown', remaining > 0);
      this.text(`${kind}-time`, remaining > 0 ? `${(remaining / 1000).toFixed(1)}` : '');
    }
    this.text('potion-count', String(player.inventory.filter(i => i.itemId === 'potion').reduce((n, i) => n + i.quantity, 0)));
    this.text('coin-count', String(player.coins));
    if (this.lastEquipment !== player.equippedWeapon) {
      this.lastEquipment = player.equippedWeapon;
      this.text('equipped-name', weapon?.name || 'Mãos livres');
      this.text('rack-name', weapon?.name || 'Nenhuma arma');
      this.text('rack-category', weapon ? CATEGORIES[weapon.category] : 'Equipe uma arma da sua bolsa');
      this.text('skill-name', weapon?.skill.name || 'Habilidade');
      this.app.querySelector<HTMLButtonElement>('.weapon-slot')!.title = weapon ? `${weapon.name} · ${CATEGORIES[weapon.category]}` : 'Nenhuma arma equipada';
      this.app.querySelector<HTMLButtonElement>('.skill-slot')!.title = weapon ? `${weapon.skill.name} · Q` : 'Equipe uma arma para usar uma habilidade';
      for (const id of ['equipped-icon','rack-icon']) { const icon = this.el(id) as HTMLImageElement; icon.classList.toggle('hidden', !weapon); if (weapon) icon.src = `/assets/icons/${weapon.id}.png`; }
      this.pulse(this.app.querySelector<HTMLElement>('.weapon-slot')!, '#dac698');
    }
    const invKey = JSON.stringify(player.inventory) + player.equippedWeapon;
    if (invKey !== this.inventoryKey) {
      this.inventoryKey = invKey; this.renderInventory();
      if (oldInventory) for (const stack of player.inventory) {
        const oldQuantity = oldInventory.filter(i => i.itemId === stack.itemId).reduce((sum, i) => sum + i.quantity, 0);
        const quantity = player.inventory.filter(i => i.itemId === stack.itemId).reduce((sum, i) => sum + i.quantity, 0);
        if (quantity > oldQuantity) this.app.querySelectorAll<HTMLElement>(`[data-item-id="${stack.itemId}"]`).forEach(slot => this.pulse(slot, '#d5c794'));
      }
    }
    this.renderQuest();
    const boss = world.enemies.find(e => e.region===player.region&&(e.kind === 'guardian'||e.kind==='elderbloom') && e.hp > 0);
    this.app.querySelector('#boss-frame .boss-heading>span')!.textContent=player.region==='elyra'?'ANCIÃO FLORESCENTE':'GUARDIÃO DO VALE';
    this.toggle('boss-frame', (player.region==='arena'||player.region==='elyra'&&player.x>2650) && !!boss);
    if (boss) {
      this.el('boss-fill').style.width = `${boss.hp / boss.maxHp * 100}%`;
      this.text('boss-phase', boss.kind==='elderbloom'?'ELITE':`FASE ${['I','II','III'][Math.max(0, boss.phase - 1)] || 'I'}`);
      this.text('boss-detail', `${Math.ceil(boss.hp)} / ${boss.maxHp} · ${boss.state === 'telegraph' ? boss.attackKind === 'charge' ? 'Investida! Prepare seu dash.' : 'Ataque iminente. Observe e reaja.' : boss.kind==='elderbloom'?'Encontro de elite · raízes e ondas':'Encontro cooperativo · 2–4 viajantes'}`);
    }
    this.toggle('death-overlay', player.hp <= 0);
    if (player.hp <= 0) this.text('respawn-count', String(Math.max(1, Math.ceil((player.deadUntil - world.time) / 1000))));
    this.text('dev-stats', `${Math.round(this.fps)} FPS · ${Math.round(ping)} ms · ${Math.round(player.x)},${Math.round(player.y)}`);
    if (weapon && !this.el('dev-panel').classList.contains('hidden') && (this.el('dev-panel') as HTMLDetailsElement).open) {
      const elapsed = player.attack ? world.time - player.attack.startedAt : 0;
      const phase = !player.attack ? 'Em guarda' : elapsed < player.attack.startup ? 'PREPARAÇÃO' : elapsed < player.attack.startup + player.attack.active ? 'ATIVO' : 'RECUPERAÇÃO';
      this.text('lab-frame', `${weapon.name}\n${CATEGORIES[weapon.category]} · ${phase}\n${weapon.combo.map((attack, i) => `${i + 1}. ${attack.startup} / ${attack.active} / ${attack.recovery} ms  |  ${attack.damage} dano`).join('\n')}\npreparação / ativo / recuperação`);
    }
  }

  message(message: ServerMessage): void {
    if (message.type === 'chat') {
      const line = document.createElement('p');
      const name = document.createElement('strong'); name.textContent = `[${message.name}]: `;
      line.append(name, document.createTextNode(message.text));
      const log = this.el('chat-messages'); log.append(line);
      while (log.children.length > 60) log.firstElementChild?.remove();
      log.scrollTop = log.scrollHeight;
    } else if (message.type === 'dialogue') {
      this.text('dialogue-title', message.title); this.text('dialogue-text', message.text);
      this.toggle('inventory-modal', false); this.toggle('menu-modal', false); this.toggle('dialogue-panel', true);
    } else if (message.type === 'notice') this.toast(message.text);
    else if (message.type === 'error') {
      if (!this.loggedIn) { this.text('login-status', message.text); (this.el('login-button') as HTMLButtonElement).disabled = false; }
      else this.toast(message.text, true);
    } else if (message.type === 'events') {
      for (const event of message.events) {
        if ((event.actorId === this.playerId || (event.type === 'victory' && event.region === this.player?.region)) && event.text && ['secret', 'victory', 'loot'].includes(event.type)) this.toast(event.text);
        if (event.region === this.player?.region && (event.type === 'bossIntro' || event.type === 'victory')) this.announceEncounter(event.type === 'victory');
      }
    }
  }

  setConnection(text: string): void {
    if (!this.loggedIn) { this.text('login-status', text); (this.el('login-button') as HTMLButtonElement).disabled = text.startsWith('Conectando'); }
    else { this.text('connection-banner', text); this.toggle('connection-banner', !!text); }
  }

  showBootError(text:string):void {this.flow.bootError(text);}
  setBootProgress(value:number,label:string):void {this.flow.progress(value,label);}
  showMainMenu(profile:SavedProfile|null):void {this.flow.setSavedProfile(profile);this.showLogin();}
  setSavedProfile(profile:SavedProfile|null):void {this.flow.setSavedProfile(profile);}
  setConnectionStage(stage:ConnectionStage,text?:string):void {if(stage==='error'){this.loggedIn=false;this.toggle('hud',false);(this.el('login-button') as HTMLButtonElement).disabled=false;}this.flow.connection(stage,text);}
  worldReady():void {this.flow.enterWorld();this.toggle('hud',true);}
  get presentationStage(){return this.flow.stage;}
  setGraphicsRenderer(renderer:'canvas'|'webgl'):void {this.settingsPanel.setRenderer(renderer);}
  updateLab(info:AnimationLabTelemetry):void {this.lab.update(info);}
  private openSettings(category:'graphics'|'controls'='graphics'):void {this.flow.retainFocus();this.toggle('menu-modal',true);this.selectTab('settings');this.settingsPanel.open(category);}

  setStats(fps: number): void { this.fps = fps; }

  applyPreferences(settings: ClientSettings): void {
    this.preferences = normalizeSettings(settings);
    this.app.style.setProperty('--ui-scale', String(this.preferences.uiScale));
    this.settingsPanel?.sync(this.preferences);
    document.body.classList.toggle('no-ui-motion',!this.preferences.uiEffects);
    document.body.classList.toggle('high-contrast',this.preferences.highContrast);
    this.app.style.setProperty('--touch-opacity',String(this.preferences.touchOpacity));
    this.el('quest-panel').style.display=this.preferences.showQuestTracker?'':'none';
    this.el('chat-panel').style.display=this.preferences.showChat?'':'none';
  }

  toggleInventory(): void {
    if (!this.loggedIn) return;
    const open = !this.visible('inventory-modal');
    this.toggle('menu-modal', false); this.toggle('dialogue-panel', false); this.toggle('inventory-modal', open);
    if (open) this.renderInventory();
  }

  toggleMap():void {if(!this.loggedIn)return;const open=!this.visible('menu-modal')||!this.visible('tab-map');this.toggle('inventory-modal',false);this.toggle('dialogue-panel',false);this.toggle('menu-modal',open);this.selectTab('map');if(open)this.atlas.open();}

  toggleMenu(): void {
    if (!this.loggedIn) return;
    if(this.lab.open){this.lab.close();return;}
    this.selectTab('settings');
    const open = !this.visible('menu-modal');
    this.toggle('inventory-modal', false); this.toggle('dialogue-panel', false); this.toggle('menu-modal', open);
  }

  focusChat(): void {
    if (!this.loggedIn || this.visible('menu-modal') || this.visible('inventory-modal') || this.visible('dialogue-panel')) return;
    this.setChat(true); (this.el('chat-input') as HTMLInputElement).focus();
  }

  isTyping(): boolean {
    const active = document.activeElement;
    return !this.loggedIn || this.lab.open || active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement || active instanceof HTMLSelectElement || !!(active as HTMLElement | null)?.isContentEditable || ['inventory-modal', 'menu-modal', 'dialogue-panel'].some(id => this.visible(id));
  }

  private setChat(open: boolean): void { this.toggle('chat-body', open); this.text('chat-chevron', open ? '⌄' : '⌃'); this.el('chat-toggle').setAttribute('aria-expanded', String(open)); }

  private selectTab(tab: string): void {
    this.app.querySelector('.menu-modal')!.classList.toggle('atlas-open',tab==='map');
    for (const id of ['map', 'controls', 'settings']) this.toggle(`tab-${id}`, tab === id);
    this.app.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(button => { const selected = button.dataset.tab === tab; button.classList.toggle('active', selected); button.setAttribute('aria-selected', String(selected)); });
  }

  private renderQuest(): void {
    if (!this.player) return;
    if(this.player.region==='elyra'){
      const q=this.player.elyraQuest,key='elyra'+JSON.stringify(q);if(key===this.questKey)return;this.questKey=key;
      this.text('quest-title','Memória das Raízes');
      const lines:[string,boolean][]=q.status==='NOT_STARTED'?[['Encontre Flora na entrada do bosque.',false]]:q.status==='COMPLETED'?[['Elyra voltou a recordar.',true]]:q.status==='OBJECTIVE_COMPLETE'?[['Volte a Flora.',false]]:[[`${q.totems.length}/3 totens despertos`,q.totems.length===3],['Liberte o Ancião Florescente',q.eliteDefeated],['Flor de Névoa · chuva ou névoa',q.flowerCollected]];
      const target=this.el('quest-objectives');target.replaceChildren();for(const [label,done]of lines){const line=document.createElement('p');line.className='objective'+(done?' complete':'');line.textContent=(done?'✓ ':'◇ ')+label;target.append(line);}return;
    }
    const quest = this.player.quest;
    const key = JSON.stringify(quest);
    if (key === this.questKey) return;
    if (this.questKey && quest.status === 'COMPLETED' && !this.questKey.includes('"COMPLETED"')) this.pulse(this.el('quest-panel'), '#d4c084');
    this.questKey = key;
    this.text('quest-title', quest.status === 'NOT_STARTED' ? 'Um novo começo' : 'Ecos das Ruínas');
    const objectives: [string, boolean][] = quest.status === 'NOT_STARTED' ? [['Converse com o Guarda na vila.', false]] : quest.status === 'COMPLETED' ? [['Ecos das Ruínas concluída', true], ['O Santuário do Vale está aberto.', false]] : quest.status === 'OBJECTIVE_COMPLETE' ? [['Volte ao Guarda na vila.', false]] : [['Investigue as ruínas', quest.investigated], [`Derrote Sentinelas · ${Math.min(quest.kills, CONFIG.quest.requiredKills)} / ${CONFIG.quest.requiredKills}`, quest.kills >= CONFIG.quest.requiredKills], ['Encontre um Fragmento Antigo', quest.fragment]];
    const container = this.el('quest-objectives'); container.replaceChildren();
    for (const [text, done] of objectives) { const line = document.createElement('p'); line.className = done ? 'objective complete' : 'objective'; const mark = document.createElement('span'); mark.textContent = done ? '✓' : '◇'; line.append(mark, document.createTextNode(text)); container.append(line); }
  }

  private renderInventory(): void {
    const inventory = this.player?.inventory || [];
    this.text('slot-count', String(inventory.length));
    this.el('slot-count').parentElement!.lastChild!.textContent = ` / ${CONFIG.inventory.slots} espaços`;
    const grid = this.el('inventory-grid'); grid.replaceChildren();
    if (!this.selectedItem && inventory[0]) this.selectedItem = this.player?.equippedWeapon || inventory[0].itemId;
    for (let index = 0; index < CONFIG.inventory.slots; index++) {
      const stack = inventory[index]; const slot = document.createElement('button'); slot.className = 'inventory-slot'; slot.type = 'button';
      if (stack) {
        const item = ITEMS[stack.itemId]; const rarity = RARITIES[item.rarity]; slot.classList.add(`rarity-${item.rarity.toLowerCase()}`); slot.setAttribute('aria-label', `${item.name} ×${stack.quantity} · ${rarity.name}`); slot.dataset.itemId = item.id;
        const icon = itemIcon(item.id, 'item-symbol');
        const quantity = document.createElement('small'); quantity.textContent = String(stack.quantity);
        const mark = document.createElement('span'); mark.className = 'slot-rarity'; mark.textContent = rarity.symbol; mark.title = rarity.name;
        slot.append(icon, quantity, mark);
        if (item.id === this.player?.equippedWeapon) { const equipped = document.createElement('span'); equipped.className = 'slot-equipped'; equipped.textContent = 'E'; equipped.title = 'Equipada'; slot.append(equipped); }
        slot.classList.toggle('selected', this.selectedItem === item.id);
        slot.setAttribute('aria-pressed', String(this.selectedItem === item.id));
        slot.addEventListener('click', () => { this.selectedItem = item.id; this.toggle('item-tooltip', false); this.renderInventory(); });
        slot.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse' && this.selectedItem !== item.id) this.showTooltip(item.id, stack.quantity, event.clientX, event.clientY); });
        slot.addEventListener('pointermove', event => { if (event.pointerType === 'mouse' && this.visible('item-tooltip')) this.positionTooltip(event.clientX, event.clientY); });
        slot.addEventListener('pointerleave', () => this.toggle('item-tooltip', false));
      } else { slot.classList.add('empty'); slot.setAttribute('aria-label', `Espaço ${index + 1} vazio`); slot.disabled = true; }
      grid.append(slot);
    }
    if (this.selectedItem) this.renderItem(this.selectedItem);
  }

  private renderItem(id: ItemId): void {
    const quantity = this.player?.inventory.filter(i => i.itemId === id).reduce((sum, i) => sum + i.quantity, 0) || 0;
    this.el('item-detail').replaceChildren(itemCard(id, this.player?.equippedWeapon || null, quantity, quantity ? { equip: id => this.callbacks.equip(id), use: () => this.callbacks.action('potion') } : undefined));
  }

  private showTooltip(id: ItemId, quantity: number, x: number, y: number): void {
    this.el('item-tooltip').replaceChildren(itemCard(id, this.player?.equippedWeapon || null, quantity));
    this.toggle('item-tooltip', true); this.positionTooltip(x, y);
  }

  private positionTooltip(x: number, y: number): void {
    const tooltip = this.el('item-tooltip');
    const bounds = tooltip.getBoundingClientRect();
    tooltip.style.left = `${Math.max(10, x + bounds.width + 24 > innerWidth ? x - bounds.width - 15 : x + 18)}px`;
    tooltip.style.top = `${Math.max(10, Math.min(y - 30, innerHeight - bounds.height - 12))}px`;
  }

  private pulse(element: HTMLElement, color: string): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || this.preferences.flashIntensity <= 0) return;
    element.animate([{ boxShadow: `0 0 0 1px ${color}, 0 0 18px ${color}55` }, { boxShadow: '0 0 0 1px transparent, 0 0 18px transparent' }], { duration: 550, easing: 'ease-out' });
  }

  private announceEncounter(victory: boolean): void {
    window.clearTimeout(this.encounterTimer);
    this.text('encounter-caption', victory ? 'UMA NOVA CRÔNICA FOI ESCRITA' : 'O SANTUÁRIO DESPERTA');
    this.text('encounter-title', victory ? 'O vale se lembra.' : 'Guardião do Vale');
    this.text('encounter-description', victory ? 'A primeira vitória pertence a quem caminhou junto.' : 'Sob a pedra, uma promessa ainda vive.');
    this.el('encounter-banner').classList.toggle('victory', victory);
    this.toggle('encounter-banner', true);
    this.encounterTimer = window.setTimeout(() => this.toggle('encounter-banner', false), victory ? 3400 : 2400);
  }

  private toast(text: string, error = false): void {
    const toast = document.createElement('div'); toast.className = `toast${error ? ' toast-error' : ''}`;
    const icon = document.createElement('span'); icon.textContent = error ? '!' : '✧'; const content = document.createElement('p'); content.textContent = text; toast.append(icon, content);
    const container = this.el('toast-container'); container.append(toast);
    while (container.children.length > 3) container.firstElementChild?.remove();
    setTimeout(() => toast.remove(), 4800);
  }
}

