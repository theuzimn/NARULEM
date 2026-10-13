import { applyGraphicsPreset, detectGraphicsCapabilities, patchGraphicsSettings, recommendGraphics, type ClientSettings, type GraphicsOptions, type PresetName } from './settings.js';

type Category='graphics'|'audio'|'controls'|'gameplay'|'accessibility';
interface Setting {key:keyof ClientSettings;name:string;note:string;kind:'range'|'check'|'select';min?:number;max?:number;step?:number;options?:[string,string][];unit?:'percent'|'integer';graphics?:boolean}
const quality:[string,string][]=[['low','Baixa'],['medium','Média'],['high','Alta']];
const extended:[string,string][]=[['off','Desativada'],...quality];
const row=(key:keyof ClientSettings,name:string,note:string,kind:Setting['kind'],extra:Partial<Setting>={}):Setting=>({key,name,note,kind,...extra});
const groups:Record<Category,Setting[]>={
 graphics:[
  row('renderScale','Resolução interna','Escala do mundo; a interface permanece nítida.','range',{min:.5,max:1.5,step:.05,unit:'percent',graphics:true}),
  row('fpsLimit','Limite de quadros','A taxa efetiva também depende do dispositivo.','select',{options:[['30','30 FPS'],['60','60 FPS'],['120','120 FPS']],graphics:true}),
  row('particleCount','Orçamento de partículas','Limite de partículas simultâneas dos efeitos.','range',{min:24,max:256,step:8,unit:'integer',graphics:true}),
  row('vfxQuality','Efeitos de combate','Densidade e detalhe dos efeitos visuais.','select',{options:[...quality,['auto','Automática']],graphics:true}),
  row('weatherQuality','Clima','Quantidade de chuva, névoa e vento.','select',{options:[...extended,['ultra','Ultra']],graphics:true}),
  row('backgroundQuality','Detalhe de fundo','Quantidade de elementos nas camadas distantes.','select',{options:quality,graphics:true}),
  row('shadowQuality','Sombras de contato','Sombras desenhadas sob atores e objetos.','select',{options:[['off','Desativadas'],['low','Simples'],['high','Detalhadas']],graphics:true}),
  row('lightShafts','Raios de luz','Feixes de luz entre as copas.','select',{options:[['off','Desativados'],['low','Suaves'],['high','Completos']],graphics:true}),
  ...([['environmentAnimation','Animação do ambiente','Movimento ambiental independente do combate.'],['foliageAnimation','Folhagem','Movimento de folhas e copas.'],['dynamicLighting','Luzes dinâmicas','Fontes de luz do mundo e do combate.'],['normalLighting','Luz por mapas normais','Relevo iluminado; requer WebGL.'],['parallax','Parallax','Movimento relativo das camadas de cenário.'],['foreground','Primeiro plano','Vegetação e detalhes próximos da câmera.'],['waterEffects','Água animada','Ondulações e reflexos da superfície.'],['ambientParticles','Partículas ambientais','Pólen, folhas e pequenas partículas do cenário.']] as const).map(([key,name,note])=>row(key,name,note,'check',{graphics:true}))
 ],
 audio:[row('masterVolume','Volume geral','Nível de toda a paisagem sonora.','range',{unit:'percent'}),row('musicVolume','Música','Trilha e camadas musicais do vale.','range',{unit:'percent'}),row('sfxVolume','Efeitos sonoros','Passos, ataques, ambiente e interface.','range',{unit:'percent'})],
 controls:[row('touchOpacity','Opacidade dos controles de toque','Aplicada ao direcional e aos botões durante a jornada.','range',{min:.35,unit:'percent'})],
 gameplay:[row('showQuestTracker','Diário na tela','Exibe os objetivos da jornada no canto da tela.','check'),row('showChat','Chat na tela','Exibe o painel de conversa global.','check')],
 accessibility:[row('uiScale','Tamanho da interface','Escala dos painéis e indicadores do jogo.','range',{min:.85,max:1.3,step:.05,unit:'percent'}),row('screenShake','Tremor da câmera','Intensidade dos impactos e abalos do mundo.','range',{unit:'percent'}),row('flashIntensity','Intensidade dos flashes','Reduz os clarões de combate.','range',{unit:'percent'}),row('highContrast','Alto contraste','Reforça textos, bordas e fundos da interface.','check'),row('uiEffects','Transições da interface','Desative para reduzir movimento nos menus e indicadores.','check',{graphics:true})]
};
const categoryNames:Record<Category,string>={graphics:'Gráficos',audio:'Áudio',controls:'Controles',gameplay:'Jogabilidade',accessibility:'Acessibilidade'};
const controls=[['A / D ou ← / →','Mover'],['Ctrl','Caminhar'],['Espaço','Pular'],['Shift','Dash'],['Mouse 1','Atacar'],['Mouse 2','Aparar'],['Q','Habilidade'],['E','Interagir'],['R','Usar poção'],['I / Tab','Inventário'],['M','Atlas'],['Enter','Conversar'],['Esc','Menu']];

export class PresentationSettings {
 private current:ClientSettings;
 private renderer:'webgl'|'canvas'|undefined;
 constructor(private host:HTMLElement,settings:ClientSettings,private change:(settings:ClientSettings)=>void,private notice:(message:string)=>void){
  this.current=settings;
  host.innerHTML=`<div class="settings-shell"><nav class="settings-categories" aria-label="Categorias das configurações">${Object.entries(categoryNames).map(([id,label],i)=>`<button type="button" data-settings-category="${id}" class="${i===0?'active':''}" aria-pressed="${i===0}"><span>0${i+1}</span>${label}</button>`).join('')}</nav><div class="settings-pages">${Object.entries(groups).map(([id,settings])=>`<section id="settings-${id}" class="settings-page ${id==='graphics'?'':'hidden'}" aria-label="${categoryNames[id as Category]}"><div class="settings-page-heading"><span>AJUSTES DO VIAJANTE</span><h3>${categoryNames[id as Category]}</h3></div>${id==='graphics'?`<div class="graphics-preset-block"><label for="graphics-preset">PERFIL VISUAL</label><div class="graphics-preset-actions"><select id="graphics-preset"><option value="low">Low · leve</option><option value="medium">Medium · equilibrado</option><option value="high">High · detalhado</option><option value="ultra">Ultra · completo</option><option value="custom" disabled>Custom · personalizado</option></select><button id="graphics-auto" class="secondary-button">Auto</button><button id="fullscreen-button" class="secondary-button">Tela cheia ↗</button></div><p id="graphics-recommendation">Auto recomenda um perfil para este dispositivo. Você pode ajustá-lo.</p><p id="graphics-renderer" class="settings-honesty">Luz por normais exige WebGL. Em Canvas, a iluminação tem uma alternativa simplificada.</p></div>`:''}${id==='audio'?'<label class="setting-row sound-master"><span>Áudio do vale</span><input id="sound-toggle" type="checkbox" checked></label>':''}${settings.map(setting=>this.setting(setting)).join('')}${id==='controls'?`<div class="controls-grid settings-controls">${controls.map(([key,label])=>`<div><span>${label}</span><kbd>${key}</kbd></div>`).join('')}</div><p class="settings-honesty">No toque, o direcional fica à esquerda e as ações à direita. Os atalhos desta versão são fixos.</p>`:''}${id==='gameplay'?'<p class="settings-honesty">Seu progresso é salvo pelo servidor. Abrir menus não pausa o mundo compartilhado.</p>':''}</section>`).join('')}</div></div><div class="settings-saved" role="status"><span>◇</span> Ajustes aplicados e guardados neste navegador.</div>`;
  host.querySelectorAll<HTMLButtonElement>('[data-settings-category]').forEach(button=>button.addEventListener('click',()=>this.open(button.dataset.settingsCategory as Category)));
  for(const settings of Object.values(groups))for(const setting of settings){
   const input=host.querySelector<HTMLInputElement|HTMLSelectElement>(`#setting-${setting.key}`)!;
   input.addEventListener(setting.kind==='range'?'input':'change',()=>{
    const value=setting.kind==='check'?(input as HTMLInputElement).checked:setting.kind==='range'||setting.key==='fpsLimit'?Number(input.value):input.value;
    const next=setting.graphics?patchGraphicsSettings(this.current,{[setting.key]:value} as Partial<GraphicsOptions>):{...this.current,[setting.key]:value};
    this.sync(next);this.change(next);
   });
  }
  host.querySelector('#graphics-preset')!.addEventListener('change',event=>{const value=(event.target as HTMLSelectElement).value as PresetName;const next=applyGraphicsPreset(this.current,value);this.sync(next);this.change(next);});
  host.querySelector('#graphics-auto')!.addEventListener('click',()=>{const result=recommendGraphics(detectGraphicsCapabilities(this.renderer));const next=applyGraphicsPreset(this.current,result.preset);this.sync(next);this.change(next);host.querySelector('#graphics-recommendation')!.textContent=result.reason;});
  host.querySelector('#fullscreen-button')!.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{this.notice('Este navegador não disponibilizou o modo de tela cheia.');}});
  this.sync(settings);
 }
 private setting(setting:Setting):string {
  const id=`setting-${setting.key}`;
  const input=setting.kind==='check'?`<input id="${id}" type="checkbox">`:setting.kind==='select'?`<select id="${id}">${setting.options!.map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>`:`<div class="settings-range"><input id="${id}" type="range" min="${setting.min??0}" max="${setting.max??1}" step="${setting.step??.01}"><output id="value-${setting.key}" for="${id}"></output></div>`;
  return `<label class="setting-row settings-field" for="${id}"><span><strong>${setting.name}</strong><small>${setting.note}</small></span>${input}</label>`;
 }
 open(category:Category='graphics'):void {
  for(const id of Object.keys(groups))this.host.querySelector(`#settings-${id}`)!.classList.toggle('hidden',id!==category);
  this.host.querySelectorAll<HTMLElement>('[data-settings-category]').forEach(button=>{const active=button.dataset.settingsCategory===category;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  this.host.querySelector('.settings-pages')!.scrollTop=0;
 }
 sync(settings:ClientSettings):void {
  this.current=settings;
  for(const list of Object.values(groups))for(const setting of list){const input=this.host.querySelector<HTMLInputElement|HTMLSelectElement>(`#setting-${setting.key}`)!;const value=settings[setting.key];if(setting.kind==='check')(input as HTMLInputElement).checked=!!value;else input.value=String(value);if(setting.kind==='range')this.host.querySelector(`#value-${setting.key}`)!.textContent=setting.unit==='integer'?String(value):`${Math.round(Number(value)*100)}%`;}
  (this.host.querySelector('#graphics-preset') as HTMLSelectElement).value=settings.graphicsPreset;
 }
 setRenderer(renderer:'webgl'|'canvas'):void {this.renderer=renderer;this.host.querySelector('#graphics-renderer')!.textContent=renderer==='canvas'?'Canvas ativo · luz por normais indisponível; a iluminação simples permanece disponível.':'WebGL ativo · luz por normais disponível nos materiais preparados para esse efeito.';}
}
