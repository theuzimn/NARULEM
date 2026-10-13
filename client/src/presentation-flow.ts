import type { ConnectionStage, PresentationStage, SavedProfile } from './presentation-types.js';

interface FlowCallbacks { settings:()=>void; controls:()=>void; cancel:()=>void; feedback?:()=>void }
const connectionCopy:Record<ConnectionStage,[string,string]>={
  connecting:['Encontrando o caminho','Conectando ao servidor do vale.'],
  authenticating:['Reconhecendo seus passos','Verificando o nome e a credencial da jornada.'],
  syncing:['Reunindo suas memórias','Sincronizando personagem, inventário e descobertas.'],
  entering:['O vale espera por você','Preparando a primeira visão do mundo.'],
  error:['O caminho foi interrompido','Não foi possível entrar no mundo.']
};

/** Presentation state reflects work done by Phaser/network, never a fabricated timer. */
export class PresentationFlow {
  stage:PresentationStage='boot';
  private saved:SavedProfile|null=null;
  private previousFocus:HTMLElement|null=null;
  private focusTicket=0;
  private failedBoot=false;
  constructor(private host:HTMLElement,private callbacks:FlowCallbacks) {
    const form=host.querySelector<HTMLFormElement>('#login-form')!;
    host.className='login-screen presentation-screen';
    host.innerHTML=`<div class="menu-landscape" aria-hidden="true">${this.sceneSVG()}<div class="menu-fog fog-far"></div><div class="menu-fog fog-near"></div><div class="menu-motes"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
      <header class="presentation-header"><span class="presentation-mark">N<span>✧</span></span><span class="presentation-edition">CRÔNICAS DO PRIMEIRO VALE <b>BETA 0.4</b></span><span class="presentation-online">UM MUNDO COMPARTILHADO</span></header>
      <div class="presentation-body"><div class="presentation-title"><span>AS RAÍZES GUARDAM O CÉU</span><h1>NARULEM</h1><div class="title-flourish"><i></i>✦<i></i></div><p>O vale se lembra de quem retorna.</p></div>
      <section id="flow-boot" class="flow-pane loading-pane"><span class="flow-eyebrow">UMA JORNADA COMEÇA</span><h2 id="boot-stage">Despertando o vale</h2><div class="loading-track" role="progressbar" aria-label="Preparação do jogo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="boot-progress"></div><i></i></div><div class="loading-caption"><span id="boot-detail">Inicializando o cliente…</span><output id="boot-percent">0%</output></div><p class="loading-lore">Alguns caminhos não pedem força. Pedem atenção.</p></section>
      <nav id="flow-menu" class="flow-pane main-menu hidden" aria-label="Menu principal"><button id="continue-button" class="menu-choice" disabled><span class="menu-choice-rune">◇</span><span>Continuar<small id="continue-detail">Nenhuma jornada guardada neste navegador</small></span><span class="menu-choice-arrow">⟶</span></button><button id="play-button" class="menu-choice"><span class="menu-choice-rune">◇</span><span>Jogar<small>Seu próximo passo começa aqui</small></span><span class="menu-choice-arrow">⟶</span></button><button id="main-settings-button" class="menu-choice"><span class="menu-choice-rune">◇</span><span>Configurações</span><span class="menu-choice-arrow">⟶</span></button><button id="main-controls-button" class="menu-choice"><span class="menu-choice-rune">◇</span><span>Controles</span><span class="menu-choice-arrow">⟶</span></button><button id="credits-button" class="menu-choice"><span class="menu-choice-rune">◇</span><span>Créditos</span><span class="menu-choice-arrow">⟶</span></button><p id="main-menu-notice" class="menu-notice" role="status"></p></nav>
      <section id="flow-play" class="flow-pane journey-pane hidden" aria-labelledby="journey-title"><button class="text-back" id="play-back">← Menu principal</button><span class="flow-eyebrow">O NOME DA SUA JORNADA</span><h2 id="journey-title">Como o vale deve chamar você?</h2><div id="journey-form-host"></div><p class="journey-note">O progresso fica neste servidor. A chave para retomá-lo permanece neste navegador.</p></section>
      <section id="flow-connection" class="flow-pane connection-pane hidden" aria-live="polite"><div id="connection-seal" class="connection-seal">✦</div><span class="flow-eyebrow">DE VOLTA AOS CAMINHOS</span><h2 id="connection-title">Encontrando o caminho</h2><p id="connection-detail">Conectando ao servidor do vale.</p><ol class="connection-steps" aria-label="Etapas da conexão"><li data-stage="connecting">Conexão</li><li data-stage="authenticating">Identidade</li><li data-stage="syncing">Memórias</li><li data-stage="entering">Mundo</li></ol><div class="connection-actions"><button id="connection-retry" class="primary-button hidden">Tentar novamente <span>⟶</span></button><button id="connection-back" class="text-back">← Voltar ao menu</button></div></section>
      <section id="flow-credits" class="flow-pane credits-pane hidden" aria-labelledby="credits-title"><button id="credits-back" class="text-back">← Menu principal</button><span class="flow-eyebrow">FEITO PARA ESTE MUNDO</span><h2 id="credits-title">Cada caminho tem uma origem.</h2><dl><div><dt>Criação e desenvolvimento</dt><dd>Narulem · projeto original em evolução</dd></div><div><dt>Arte, animação e som</dt><dd>Conteúdo original, fontes de produção editáveis e áudio sintetizado.</dd></div><div><dt>Tipografia</dt><dd>Cinzel — NDISCOVER<br>Alegreya Sans — Huerta Tipográfica<br><span>Licença SIL Open Font License 1.1</span></dd></div><div><dt>Tecnologia</dt><dd>Phaser · TypeScript · Vite · Node.js · WebSocket · SQLite</dd></div></dl><p>Artefatos, licenças e limites de produção são documentados nos arquivos do projeto. Nenhum asset de outro jogo foi usado.</p></section>
      </div><footer class="presentation-footer"><span>VALE DE NARULEM <i>·</i> BOSQUE DE ELYRA</span><span>VERSÃO DE TESTES <b>0.4</b></span></footer>`;
    host.querySelector('#journey-form-host')!.append(form);
    form.querySelector('label')!.textContent='NOME DO VIAJANTE';
    this.on('play-button',()=>this.showPlay());
    this.on('continue-button',()=>{if(this.saved){this.nameInput.value=this.saved.name;form.requestSubmit();}});
    this.on('main-settings-button',callbacks.settings);
    this.on('main-controls-button',callbacks.controls);
    this.on('credits-button',()=>this.setStage('credits'));
    this.on('credits-back',()=>this.showMenu());
    this.on('play-back',()=>this.showMenu());
    this.on('connection-back',()=>{callbacks.cancel();this.showMenu();});
    this.on('connection-retry',()=>{if(this.failedBoot)location.reload();else form.requestSubmit();});
    host.querySelectorAll('button').forEach(button=>button.addEventListener('pointerenter',()=>callbacks.feedback?.()));
    host.addEventListener('keydown',event=>this.keydown(event));
    this.setStage('boot');
  }
  private get nameInput():HTMLInputElement{return this.host.querySelector('#player-name')!;}
  private on(id:string,callback:()=>void):void {this.host.querySelector(`#${id}`)!.addEventListener('click',()=>{this.callbacks.feedback?.();callback();});}
  private paneFor(stage:PresentationStage):string{return stage==='boot'||stage==='loading'?'boot':stage==='play'?'play':stage==='credits'?'credits':stage==='menu'?'menu':'connection';}
  private setStage(stage:PresentationStage):void {
    this.stage=stage;this.host.dataset.flow=stage;this.host.classList.toggle('hidden',stage==='world');
    for(const pane of ['boot','menu','play','connection','credits'])this.host.querySelector(`#flow-${pane}`)!.classList.toggle('hidden',this.paneFor(stage)!==pane);
    const ticket=++this.focusTicket;
    queueMicrotask(()=>{if(ticket!==this.focusTicket||stage==='boot'||stage==='loading'||stage==='world')return;const pane=this.host.querySelector<HTMLElement>(`#flow-${this.paneFor(stage)}`);const target=stage==='play'?this.nameInput:pane?.querySelector<HTMLElement>('button:not(:disabled),input');target?.focus({preventScroll:true});});
  }
  setSavedProfile(profile:SavedProfile|null):void {
    this.saved=profile;
    (this.host.querySelector('#continue-button') as HTMLButtonElement).disabled=!profile;
    this.host.querySelector('#continue-detail')!.textContent=profile?`Retomar a jornada de ${profile.name}`:'Nenhuma jornada guardada neste navegador';
  }
  progress(value:number,stage:string):void {
    this.setStage('loading');const progress=Math.max(0,Math.min(1,Number.isFinite(value)?value:0));
    this.host.querySelector<HTMLElement>('#boot-progress')!.style.width=`${progress*100}%`;
    this.host.querySelector('#boot-percent')!.textContent=`${Math.round(progress*100)}%`;
    this.host.querySelector('.loading-track')!.setAttribute('aria-valuenow',String(Math.round(progress*100)));
    this.host.querySelector('#boot-stage')!.textContent=stage;
    this.host.querySelector('#boot-detail')!.textContent=progress>=1?'Preparação concluída.':'Carregando recursos do mundo…';
  }
  showMenu(error?:string):void {this.host.querySelector('#main-menu-notice')!.textContent=error||'';this.setStage('menu');}
  showPlay():void {this.setStage('play');}
  bootError(text:string):void {this.failedBoot=true;this.connection('error',text);this.host.querySelector('#connection-retry')!.textContent='Recarregar';const link=document.createElement('a');link.id='renderer-fallback';link.className='text-back';link.textContent='Abrir em modo compatível (Canvas)';const url=new URL(location.href);url.searchParams.set('renderer','canvas');link.href=url.toString();if(!this.host.querySelector('#renderer-fallback'))this.host.querySelector('.connection-actions')!.append(link);this.host.querySelector('#connection-back')!.classList.add('hidden');}
  connection(stage:ConnectionStage,text?:string):void {
    this.setStage(stage);const copy=connectionCopy[stage];
    this.host.querySelector('#connection-title')!.textContent=copy[0];this.host.querySelector('#connection-detail')!.textContent=text||copy[1];
    this.host.querySelector('#connection-retry')!.classList.toggle('hidden',stage!=='error');
    this.host.querySelector('#connection-seal')!.textContent=stage==='error'?'◇':'✦';
    const stages=['connecting','authenticating','syncing','entering'];const index=stages.indexOf(stage);
    this.host.querySelectorAll<HTMLElement>('[data-stage]').forEach((step,i)=>{step.classList.toggle('complete',i<index);step.classList.toggle('current',i===index);});
  }
  enterWorld():void {this.setStage('world');}
  retainFocus():void {this.previousFocus=document.activeElement as HTMLElement;}
  restoreFocus():void {this.previousFocus?.focus({preventScroll:true});}
  private keydown(event:KeyboardEvent):void {
    if(this.stage==='world'||this.stage==='boot'||this.stage==='loading')return;
    if(event.key==='Escape'&&this.stage!=='menu'&&!this.failedBoot){event.preventDefault();event.stopPropagation();if(['connecting','authenticating','syncing','entering','error'].includes(this.stage))this.callbacks.cancel();this.showMenu();return;}
    if(event.target instanceof HTMLInputElement)return;
    if(this.stage==='menu'&&['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      event.preventDefault();event.stopPropagation();const buttons=[...this.host.querySelectorAll<HTMLButtonElement>('#flow-menu button:not(:disabled)')];const current=buttons.indexOf(document.activeElement as HTMLButtonElement);const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(current+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;buttons[next]?.focus();
    }
  }
  private sceneSVG():string {
    return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="menu-sky" x2="0" y2="1"><stop stop-color="#162934"/><stop offset=".7" stop-color="#607764"/><stop offset="1" stop-color="#b6ad79"/></linearGradient><linearGradient id="menu-water" x2="0" y2="1"><stop stop-color="#678879"/><stop offset="1" stop-color="#183c3b"/></linearGradient><radialGradient id="menu-sun"><stop stop-color="#e6d09c" stop-opacity=".9"/><stop offset="1" stop-color="#e6d09c" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#menu-sky)"/><ellipse cx="1120" cy="385" rx="490" ry="330" fill="url(#menu-sun)" opacity=".29"/><path d="M0 590L210 315L290 390L440 170L565 370L650 320L740 478L880 312L982 374L1080 262L1290 432L1408 287L1600 455V1000H0Z" fill="#314954"/><path d="M0 675L137 540L210 570L374 412L495 561L612 464L753 600L965 434L1100 557L1245 434L1434 514L1600 438V1000H0Z" fill="#36594f"/><g class="menu-distant-trees" fill="#2b4d43"><path d="M680 662l30-185 25 185Zm42 0l38-259 29 259Zm55 0l34-229 37 229Zm65 0l33-280 35 280Zm52 0l35-211 25 211Zm420 0l40-267 38 267Zm57 0l35-314 42 314Zm70 0l32-237 33 237Zm50 0l39-284 31 284Zm55 0l35-350 46 350Z"/></g><path d="M910 668Q1190 600 1600 651V1000H695Q726 808 910 668Z" fill="url(#menu-water)"/><g stroke="#acbb8a" stroke-opacity=".15" fill="none"><path d="M1030 715h420m-530 65h340m-450 75h620m-660 53h340m-109-200h241"/><path class="menu-water-shimmer" d="M1130 690h110m-165 45h200m-247 70h255m-346 120h298" stroke-width="2"/></g><path d="M0 642Q364 576 762 650L979 685L796 754L716 866L615 1000H0Z" fill="#183a32"/><path d="M1100 649l31-174 107-13 8 190-29 8-7-131-38 5-15 112Z" fill="#677261"/><path d="M1102 467l141-16 3 27-140 19Zm33-14l67-6-4-65-57 4Z" fill="#76816a"/><path d="M1141 383l10-28h39l10 24Zm-15 231l-12 21 5 20 26-8m67-91l17-10 7 24-17 11" fill="#899275"/><path d="M1238 461Q1169 429 1132 486M1230 521Q1204 568 1241 619M1133 599Q1101 578 1128 543" stroke="#294f3b" stroke-width="14" fill="none"/><path d="M1582 1000L1541 428L1478 182L1537 0H1600V1000Z" fill="#102f2a"/><path d="M1560 411Q1474 371 1386 221L1267 93L1294 73L1415 188L1561 309ZM1531 184L1388 151L1278 183L1260 162L1365 109L1517 120" fill="#102f2a"/><path d="M1218 0Q1255 85 1388 69Q1338 165 1448 152Q1415 243 1526 227L1600 354V0Z" fill="#173c30"/><path d="M0 929Q213 816 385 869L621 989L803 927L1004 1000H0Z" fill="#0b2422"/><g class="menu-near-leaves" fill="#2a503b"><path d="M1463 232q-39-39-54-8q10 39 54 8Zm-26-82q-50 12-36 42q43 6 36-42ZM1383 178q-62-10-52 29q39 20 52-29Zm-79-42q-36-39-51-7q13 31 51 7ZM1534 352q-68-11-56 23q44 21 56-23Z"/></g></svg>`;
  }
}
