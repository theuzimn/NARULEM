import { ANIMATIONS, STANCE_ANIMATIONS } from '../../shared/animation-data.js';
import { CATEGORIES, WEAPON_LIST } from '../../shared/weapons.js';
import { DEFAULT_LAB_OPTIONS, type AnimationLabCommand, type AnimationLabOptions, type AnimationLabTelemetry } from './presentation-types.js';
import { ANIMATION_STATUSES, loadAnimationCatalog, type AnimationCatalog } from './animation-library.js';

/** The lab requests a local scene preview. Authoritative equipment is changed only by the arsenal. */
export class PresentationLab {
 private state={...DEFAULT_LAB_OPTIONS};
 private previousFocus:HTMLElement|null=null;
 private lastTelemetry='';
 private catalog:AnimationCatalog|null=null;
 readonly element:HTMLElement;
 constructor(host:HTMLElement,private send:((command:AnimationLabCommand)=>void)|undefined){
  this.element=document.createElement('section');this.element.id='animation-lab';this.element.className='animation-lab hidden';this.element.setAttribute('aria-label','Laboratório de animação');
  this.element.innerHTML=`<header class="lab-heading"><div><span>FERRAMENTA DE PRODUÇÃO · LOCAL</span><h2>Animation Lab</h2></div><button id="animation-lab-close" class="close-button" aria-label="Fechar Animation Lab">×</button></header><div class="lab-inspector"><p class="lab-scope">Prévia visual local. O mundo multiplayer continua. A arma de prévia não altera seu equipamento.</p><label>Animação<select id="animation-lab-animation">${Object.keys(ANIMATIONS).map(name=>`<option value="${name}">${name}</option>`).join('')}</select></label><label>Arma de prévia<select id="animation-lab-weapon"><option value="sword">Espada de Teste</option>${Object.entries(CATEGORIES).map(([category,label])=>`<optgroup label="${label}">${WEAPON_LIST.filter(w=>w.category===category).map(w=>`<option value="${w.id}">${w.name}</option>`).join('')}</optgroup>`).join('')}</select></label><div class="lab-double"><label>Postura<select id="animation-lab-stance"><option value="">Livre</option>${Object.entries(CATEGORIES).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select></label><label>Direção<select id="animation-lab-direction"><option value="1">Direita →</option><option value="-1">← Esquerda</option></select></label></div><div class="lab-transport"><button id="animation-lab-prev" title="Quadro anterior">|‹</button><button id="animation-lab-play">Pausar</button><button id="animation-lab-next" title="Próximo quadro">›|</button><button id="animation-lab-restart" title="Reiniciar animação">↻</button></div><div class="lab-speed" aria-label="Velocidade da prévia">${[.25,.5,1,2].map(speed=>`<button data-lab-speed="${speed}" aria-pressed="${speed===1}" class="${speed===1?'active':''}">${speed}×</button>`).join('')}</div><div class="lab-timeline" aria-label="Progresso da animação"><span id="animation-lab-progress"></span></div><dl id="animation-lab-info"><div><dt>Quadro solicitado</dt><dd id="animation-lab-frame">— / —</dd></div><div><dt>No objeto Phaser</dt><dd id="animation-lab-sprite-frame">Indisponível</dd></div><div><dt>FPS de autoria</dt><dd id="animation-lab-authored-fps">Indisponível</dd></div><div><dt>FPS de render</dt><dd id="animation-lab-render-fps">Indisponível</dd></div><div><dt>Quadro / tempo da prévia</dt><dd id="animation-lab-time">—</dd></div><div><dt>Fase</dt><dd id="animation-lab-phase">Aguardando runtime</dd></div><div><dt>Arma</dt><dd id="animation-lab-current-weapon">—</dd></div></dl><p class="lab-measurement-note">Quadros contados a partir de 1. Objeto atualizado ≠ pixels na tela confirmados. FPS de render mede a cadência da cena; a velocidade × é separada.</p><fieldset class="lab-overlays"><legend>Guias de produção</legend>${[['hitboxes','Hitboxes'],['hurtboxes','Hurtboxes'],['grips','Mãos / grips'],['pivots','Pivôs'],['tips','Ponta da arma'],['trails','Trajetórias'],['normals','Mapas normais']].map(([key,label])=>`<label><input type="checkbox" data-lab-overlay="${key}" ${this.state[key as keyof AnimationLabOptions]?'checked':''}>${label}</label>`).join('')}</fieldset><label class="lab-angle">Ângulo da luz <output id="animation-lab-angle-value">−35°</output><input id="animation-lab-light" type="range" min="-180" max="180" step="5" value="-35"></label><div class="lab-double"><label>Cenário<select id="animation-lab-backdrop"><option value="village">Vila</option><option value="forest">Floresta</option><option value="elyra">Elyra</option><option value="cave">Caverna</option><option value="ruins">Ruínas</option><option value="arena">Santuário</option></select></label><label>Clima local<select id="animation-lab-weather"><option value="clear">Céu aberto</option><option value="rain">Chuva</option><option value="mist">Névoa</option><option value="wind">Vento</option></select></label></div><label>Perfil da prévia<select id="animation-lab-preset"><option value="low">Low</option><option value="medium">Medium</option><option value="high" selected>High</option><option value="ultra">Ultra</option></select></label><p id="animation-lab-status" class="lab-runtime-note" role="status">${send?'Abra uma animação para consultar dados reais do runtime.':'Runtime do laboratório indisponível nesta sessão.'}</p></div><footer>Os comandos do arsenal continuam sujeitos ao servidor.</footer>`;
  host.append(this.element);
  this.element.querySelector('.lab-scope')!.insertAdjacentHTML('afterend','<label>Personagem<select id="animation-lab-source"><option value="beta4">Beta 0.4 · personagem atual</option><option value="foundation01">Foundation 01 · Blender → pixel</option></select></label><div id="animation-lab-foundation" class="lab-foundation hidden"><label><input id="animation-lab-compare" type="checkbox" checked> Comparar com Beta 0.4</label><p>Corpos sem armas, albedo neutro e mesma linha dos pés. Os ciclos são alinhados por fase; a Beta usa os oito quadros originais.</p><button id="animation-lab-reload" type="button">Recarregar export</button></div>');
  this.element.querySelector<HTMLSelectElement>('#animation-lab-source')!.add(new Option('Biblioteca · Blender / catálogo','library'));
  this.element.querySelector('#animation-lab-foundation')!.insertAdjacentHTML('afterend',`<section id="animation-lab-library" class="lab-library hidden"><div class="lab-double"><label>Categoria<select id="animation-lab-category"><option value="">Todas</option></select></label><label>Status<select id="animation-lab-status-filter"><option value="">Todos</option>${ANIMATION_STATUSES.map(status=>`<option>${status}</option>`).join('')}</select></label></div><p id="animation-lab-library-count">Carregando catálogo…</p><article id="animation-lab-entry" aria-live="polite"></article></section>`);
  for(const id of ['category','status-filter'])this.element.querySelector(`#animation-lab-${id}`)!.addEventListener('change',()=>this.syncLibrarySelection());
  this.on('reload',()=>{if(this.state.characterSource==='library'){void this.loadLibrary(true);send?.({type:'reload-library'});}else send?.({type:'reload-foundation'});});
  this.element.querySelector<HTMLInputElement>('#animation-lab-compare')!.addEventListener('change',event=>this.configure({compare:(event.target as HTMLInputElement).checked}));
  this.on('close',()=>this.close());this.on('play',()=>this.configure({playing:!this.state.playing}));
  this.on('prev',()=>{this.configure({playing:false});send?.({type:'step',delta:-1});});this.on('next',()=>{this.configure({playing:false});send?.({type:'step',delta:1});});this.on('restart',()=>send?.({type:'restart'}));
  const selection=(id:string,key:keyof AnimationLabOptions,numeric=false)=>this.element.querySelector<HTMLSelectElement>(`#animation-lab-${id}`)!.addEventListener('change',event=>{const value=(event.target as HTMLSelectElement).value;if(key==='animation'&&this.state.characterSource==='library'){this.configure({libraryId:value||null});return;}const patch={[key]:numeric?Number(value):value||null};if(key==='stance'&&value)patch.animation=STANCE_ANIMATIONS[value as keyof typeof STANCE_ANIMATIONS];if(key==='animation')patch.stance=null;this.configure(patch as Partial<AnimationLabOptions>);});
  selection('source','characterSource');selection('animation','animation');selection('weapon','weaponId');selection('stance','stance');selection('direction','direction',true);selection('backdrop','backdrop');selection('weather','weather');selection('preset','preset');
  this.element.querySelectorAll<HTMLButtonElement>('[data-lab-speed]').forEach(button=>button.addEventListener('click',()=>this.configure({speed:Number(button.dataset.labSpeed) as AnimationLabOptions['speed']})));
  this.element.querySelectorAll<HTMLInputElement>('[data-lab-overlay]').forEach(input=>input.addEventListener('change',()=>this.configure({[input.dataset.labOverlay!]:input.checked})));
  this.element.querySelector<HTMLInputElement>('#animation-lab-light')!.addEventListener('input',event=>this.configure({lightAngle:Number((event.target as HTMLInputElement).value)}));
  this.element.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();this.close();}});
  if(!send)this.element.querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLButtonElement>('input,select,button:not(#animation-lab-close)').forEach(input=>input.disabled=true);
 }
 get open():boolean{return !this.element.classList.contains('hidden');}
 show():void {this.previousFocus=document.activeElement as HTMLElement;this.element.classList.remove('hidden');document.body.classList.add('lab-open');this.configure({enabled:true});this.element.querySelector<HTMLButtonElement>('#animation-lab-close')!.focus();}
 close():void {if(!this.open)return;this.element.classList.add('hidden');document.body.classList.remove('lab-open','lab-library-open');this.state.enabled=false;this.send?.({type:'close'});this.previousFocus?.focus({preventScroll:true});}
 private on(id:string,callback:()=>void):void {this.element.querySelector(`#animation-lab-${id}`)!.addEventListener('click',callback);}
 private configure(patch:Partial<AnimationLabOptions>):void {
  const sourceChanged=patch.characterSource!==undefined&&patch.characterSource!==this.state.characterSource;
  if((patch.characterSource||this.state.characterSource)==='foundation01'&&!['idle','walk','run'].includes(patch.animation||this.state.animation||'idle'))patch={...patch,animation:'idle',stance:null};
  this.state={...this.state,...patch};this.send?.({type:'configure',patch});
  document.body.classList.toggle('lab-library-open',this.open&&this.state.characterSource==='library');
  if(sourceChanged)this.syncSource();
  const value=(id:string,text:string)=>{(this.element.querySelector(`#animation-lab-${id}`) as HTMLSelectElement).value=text;};
  value('animation',this.state.characterSource==='library'?this.state.libraryId||'':this.state.animation||'idle');value('stance',this.state.stance||'');
  if(this.state.characterSource==='library')this.showLibraryEntry();
  this.element.querySelector('#animation-lab-play')!.textContent=this.state.playing?'Pausar':'Reproduzir';
  this.element.querySelector('#animation-lab-angle-value')!.textContent=`${this.state.lightAngle}°`;
  this.element.querySelectorAll<HTMLButtonElement>('[data-lab-speed]').forEach(button=>{const active=Number(button.dataset.labSpeed)===this.state.speed;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
 }
 private syncSource():void {
  const foundation=this.state.characterSource==='foundation01',library=this.state.characterSource==='library',art=foundation||library;
  this.element.querySelector('#animation-lab-foundation')!.classList.toggle('hidden',!art);
  this.element.querySelector('#animation-lab-library')!.classList.toggle('hidden',!library);
  this.element.querySelector('#animation-lab-foundation p')!.textContent=library?'Comparação por fase com Beta 0.4 e Foundation 01 quando há ciclo histórico correspondente. Mesma escala, albedo neutro; nenhuma aprovação estética automática.':'Corpos sem armas, albedo neutro e mesma linha dos pés. Os ciclos são alinhados por fase; a Beta usa os oito quadros originais.';
  this.element.querySelector('#animation-lab-compare')!.parentElement!.lastChild!.textContent=library?' Comparar com Beta / Foundation':' Comparar com Beta 0.4';
  this.element.querySelector<HTMLInputElement>('#animation-lab-compare')!.disabled=false;
  this.element.querySelector<HTMLSelectElement>('#animation-lab-animation')!.innerHTML=(library?[]:foundation?['idle','walk','run']:Object.keys(ANIMATIONS)).map(name=>`<option value="${name}">${name}</option>`).join('');
  this.element.querySelector<HTMLSelectElement>('#animation-lab-animation')!.disabled=false;
  for(const id of ['weapon','stance','light'])this.element.querySelector<HTMLInputElement|HTMLSelectElement>(`#animation-lab-${id}`)!.disabled=art;
  for(const key of ['hitboxes','hurtboxes','tips','trails','normals']){
   const input=this.element.querySelector<HTMLInputElement>(`[data-lab-overlay="${key}"]`)!;input.disabled=art;input.checked=art?false:Boolean(this.state[key as keyof AnimationLabOptions]);
  }
  for(const id of ['play','prev','next','restart'])this.element.querySelector<HTMLButtonElement>(`#animation-lab-${id}`)!.disabled=false;
  for(const key of ['grips','pivots'])this.element.querySelector<HTMLInputElement>(`[data-lab-overlay="${key}"]`)!.disabled=false;
  if(library){if(this.catalog)this.syncLibrarySelection();else void this.loadLibrary();}
 }
 private async loadLibrary(reload=false):Promise<void>{
  try{
   this.catalog=await loadAnimationCatalog(reload);
   const categories=this.element.querySelector<HTMLSelectElement>('#animation-lab-category')!,previous=categories.value;
   categories.replaceChildren(new Option('Todas',''),...this.catalog.categories.map(category=>new Option(category,category)));categories.value=previous;
   if(this.state.characterSource==='library')this.syncLibrarySelection();
  }catch(error:unknown){this.element.querySelector('#animation-lab-library-count')!.textContent=error instanceof Error?error.message:'Catálogo indisponível.';}
 }
 private syncLibrarySelection():void{
  if(!this.catalog)return;
  const category=this.element.querySelector<HTMLSelectElement>('#animation-lab-category')!.value,status=this.element.querySelector<HTMLSelectElement>('#animation-lab-status-filter')!.value;
  const entries=this.catalog.entries.filter(entry=>(!category||entry.category===category)&&(!status||entry.status===status));
  const select=this.element.querySelector<HTMLSelectElement>('#animation-lab-animation')!;
  select.replaceChildren(...entries.map(entry=>new Option(`${entry.id} · ${entry.status}`,entry.id)));select.disabled=!entries.length;
  this.element.querySelector('#animation-lab-library-count')!.textContent=`${entries.length} / ${this.catalog.entries.length} animações · ${entries.filter(entry=>entry.asset).length} com export`;
  const id=entries.some(entry=>entry.id===this.state.libraryId)?this.state.libraryId:entries.find(entry=>entry.id===(this.catalog?.featuredId||'ART_run_intense_v2'))?.id||entries[0]?.id||null;
  this.configure({libraryId:id});
 }
 private showLibraryEntry():void{
  const entry=this.catalog?.entries.find(item=>item.id===this.state.libraryId),target=this.element.querySelector('#animation-lab-entry')!;
  target.replaceChildren();
  const text=(tag:string,value:string,className?:string)=>{const node=document.createElement(tag);node.textContent=value;if(className)node.className=className;target.append(node);};
  if(entry){
   text('strong',entry.status,'lab-entry-status');text('p',entry.purpose);
   text('p',`${entry.loop?'Loop':'One-shot'} · ${entry.frames} quadros · ${entry.fps} FPS · prioridade ${entry.priority}${entry.timingBasis==='proposal'?' · timing proposto':''}`);
   text('p',`Root motion visual: ${entry.rootMotion}`);
   if(entry.weaponFamily)text('p',`Família: ${entry.weaponFamily}`);
   if(entry.condition)text('p',entry.condition);
   if(!entry.asset)text('p','Sem export: esta entrada é planejamento. Nenhum sprite substituto é exibido.','lab-entry-planned');
   else text('p','Revisão artística pendente. O status só muda por revisão explícita.');
  }else text('p',this.catalog?'Nenhuma animação corresponde aos filtros.':'Carregando catálogo…');
  const available=!!entry?.asset;
  for(const id of ['play','prev','next','restart'])this.element.querySelector<HTMLButtonElement>(`#animation-lab-${id}`)!.disabled=!available;
  for(const key of ['grips','pivots'])this.element.querySelector<HTMLInputElement>(`[data-lab-overlay="${key}"]`)!.disabled=!available;
 }
 update(info:AnimationLabTelemetry):void {
  if(!this.open)return;
  const key=JSON.stringify(info);if(key===this.lastTelemetry)return;this.lastTelemetry=key;
  const text=(id:string,value:string)=>{const target=this.element.querySelector(`#animation-lab-${id}`)!;if(target.textContent!==value)target.textContent=value;};
  const assigned=info.spriteFrame;
  text('sprite-frame',typeof assigned==='number'&&Number.isInteger(assigned)&&assigned>=0&&assigned<info.frames?`${assigned+1} / ${info.frames}`:'Indisponível');
  text('authored-fps',typeof info.authoredFps==='number'&&Number.isFinite(info.authoredFps)?`${info.authoredFps} FPS`:info.authoredFps===null?'Variável por fase':'Indisponível');
  text('render-fps',typeof info.renderFps==='number'&&Number.isFinite(info.renderFps)&&info.renderFps>0?`${info.renderFps.toFixed(0)} FPS`:'Indisponível');
  text('frame',info.frames?`${info.frame+1} / ${info.frames}`:'— / —');text('time',info.frames?`${Math.round(info.frameDuration)} ms / ${Math.round(info.elapsed)} ms`:'Sem export');text('phase',`${info.animation} · ${info.phase}`);text('current-weapon',info.weapon);text('status',info.note||(info.normalsAvailable===false?'Mapas normais indisponíveis neste renderer. As outras guias permanecem disponíveis.':`${info.renderer||'Runtime'} · dados da animação local.`));
  (this.element.querySelector('#animation-lab-progress') as HTMLElement).style.width=`${Math.max(0,Math.min(100,(info.frame+1)/Math.max(1,info.frames)*100))}%`;
  if(this.state.playing!==info.playing){this.state.playing=info.playing;text('play',info.playing?'Pausar':'Reproduzir');}
 }
}
