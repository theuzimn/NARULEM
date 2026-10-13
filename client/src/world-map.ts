import { ATLAS_REGIONS, ATLAS_ROUTES, atlasForRegion, atlasRegion, type AtlasRegionId } from '../../shared/world-atlas.js';
import { ELYRA_POINTS, REGIONS, type ElyraPoint } from '../../shared/world.js';
import type { PlayerState, RegionId, WorldSnapshot } from '../../shared/types.js';

const NS = 'http://www.w3.org/2000/svg';
const weatherNames = { clear:'Céu aberto', rain:'Chuva', mist:'Névoa', wind:'Vento forte' };
const safe = (text: string) => text.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));

/** Read-only cartography. Discovery, locks, POIs and position come from server state. */
export class WorldMap {
  private player: PlayerState | null = null;
  private world: WorldSnapshot | null = null;
  private selected: AtlasRegionId = 'vale';
  private mode: 'world'|'local' = 'world';
  private localRegion: RegionId = 'village';
  private zoom = 1;
  private stateKey = '';
  private localKey = '';

  constructor(private host: HTMLElement) {
    host.innerHTML = `<section class="atlas" aria-label="Atlas de Narulem">
      <div class="atlas-toolbar"><div><span class="atlas-kicker">CARTAS DOS VIAJANTES · VOL. I</span><h3>Um mundo além do vale.</h3></div><div class="atlas-modes" role="group" aria-label="Tipo de mapa"><button id="atlas-world-mode" class="active" aria-pressed="true">Mundo</button><button id="atlas-local-mode" aria-pressed="false">Mapa local</button></div></div>
      <div id="atlas-world-view"><div class="atlas-layout"><div class="atlas-chart-column"><div class="atlas-chart-tools"><label for="atlas-region-select">REGIÃO</label><select id="atlas-region-select">${ATLAS_REGIONS.map(r => `<option value="${r.id}">${r.name}${r.playable?'':' · futura'}</option>`).join('')}</select><div class="atlas-zoom"><button id="atlas-zoom-out" aria-label="Afastar mapa">−</button><button id="atlas-zoom-in" aria-label="Aproximar mapa">+</button></div></div><div id="atlas-viewport" class="atlas-viewport">${this.worldSVG()}</div><div class="atlas-legend"><span><i class="legend-current"></i>Você está aqui</span><span><i class="legend-discovered"></i>Descoberta</span><span><i class="legend-unvisited"></i>Não visitada</span><span><i class="legend-planned"></i>Planejada</span></div><p class="atlas-honesty">Duas macro-regiões jogáveis nesta beta. Os outros territórios representam planos para o futuro.</p></div><aside id="atlas-detail" class="atlas-detail" aria-live="polite"></aside></div></div>
      <div id="atlas-local-view" class="hidden"><div class="local-map-heading"><div><span class="atlas-kicker">CAMINHOS REGISTRADOS</span><h3 id="local-map-name"></h3></div><label>Área <select id="local-region-select">${Object.values(REGIONS).map(r => `<option value="${r.id}">${r.name}</option>`).join('')}</select></label></div><div id="local-map-canvas" class="local-map-canvas"></div><div id="local-map-points" class="local-map-points"></div><p class="local-map-note">Mapa lateral da região. As passagens, plataformas e posições seguem os dados do mundo. Caminhe até uma passagem e use E para viajar.</p></div>
      <div class="atlas-footer"><span id="atlas-discovery-count">1 / 6 áreas registradas</span><span>◆ Exploração a pé <i>·</i> Nenhuma viagem rápida</span></div>
    </section>`;
    host.querySelector<HTMLButtonElement>('#atlas-world-mode')!.addEventListener('click', () => this.setMode('world'));
    host.querySelector<HTMLButtonElement>('#atlas-local-mode')!.addEventListener('click', () => this.setMode('local'));
    host.querySelector<HTMLSelectElement>('#atlas-region-select')!.addEventListener('change', e => this.select((e.target as HTMLSelectElement).value as AtlasRegionId));
    host.querySelector<HTMLSelectElement>('#local-region-select')!.addEventListener('change', e => { this.localRegion = (e.target as HTMLSelectElement).value as RegionId; this.localKey=''; this.renderLocal(); });
    host.querySelector('#atlas-zoom-in')!.addEventListener('click', () => this.setZoom(Math.min(1.8,this.zoom+.2)));
    host.querySelector('#atlas-zoom-out')!.addEventListener('click', () => this.setZoom(Math.max(.8,this.zoom-.2)));
    host.querySelectorAll<SVGElement>('[data-atlas-region]').forEach(region => {
      const choose = () => this.select(region.dataset.atlasRegion as AtlasRegionId);
      region.addEventListener('click', choose);
      region.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); } });
    });
    this.renderDetail();
  }

  update(player: PlayerState, world: WorldSnapshot): void {
    this.player = player; this.world = world;
    const key = [player.region,player.discoveredRegions.join(','),player.elyraSecretFound,JSON.stringify(player.elyraQuest),player.quest.status].join('|');
    if (key !== this.stateKey) {
      this.stateKey=key;
      for (const region of ATLAS_REGIONS) {
        const nodes = this.host.querySelectorAll<SVGElement>(`[data-atlas-region="${region.id}"]`);
        const current = region.maps.includes(player.region);
        const discovered = region.maps.some(id => player.discoveredRegions.includes(id));
        for (const node of nodes) {
          node.classList.toggle('atlas-current',current); node.classList.toggle('atlas-discovered',discovered);
          node.setAttribute('aria-label',`${region.name}. ${current?'Você está aqui':discovered?'Descoberta':region.playable?'Jogável, ainda não visitada':'Planejada, indisponível nesta beta'}`);
        }
      }
      this.host.querySelector('#atlas-discovery-count')!.textContent=`${player.discoveredRegions.length} / ${Object.keys(REGIONS).length} áreas registradas`;
      this.renderDetail(); this.localKey='';
    }
    if (this.mode === 'local' && this.host.getClientRects().length>0) this.renderLocal();
  }

  open(): void {
    if (this.player) { this.localRegion=this.player.region; this.select(atlasForRegion(this.player.region).id); }
    this.setMode('world');
  }

  private select(id: AtlasRegionId): void {
    this.selected=id;
    (this.host.querySelector('#atlas-region-select') as HTMLSelectElement).value=id;
    this.host.querySelectorAll<SVGElement>('[data-atlas-region]').forEach(node => node.classList.toggle('atlas-selected',node.dataset.atlasRegion===id));
    this.renderDetail();
  }

  private setMode(mode:'world'|'local'): void {
    this.mode=mode;
    for (const name of ['world','local'] as const) {
      this.host.querySelector(`#atlas-${name}-view`)!.classList.toggle('hidden',name!==mode);
      this.host.querySelector(`#atlas-${name}-mode`)!.classList.toggle('active',name===mode);
      this.host.querySelector(`#atlas-${name}-mode`)!.setAttribute('aria-pressed',String(name===mode));
    }
    if (mode==='local') { this.localKey=''; this.renderLocal(); }
  }

  private setZoom(value:number): void {
    this.zoom=value;
    this.host.querySelector<SVGElement>('#world-atlas-svg')!.style.width=`${value*100}%`;
    (this.host.querySelector('#atlas-zoom-out') as HTMLButtonElement).disabled=value<=.8;
    (this.host.querySelector('#atlas-zoom-in') as HTMLButtonElement).disabled=value>=1.8;
  }

  private renderDetail(): void {
    const region=atlasRegion(this.selected), discovered=region.maps.some(id=>this.player?.discoveredRegions.includes(id));
    const current=!!this.player && region.maps.includes(this.player.region);
    const routes=ATLAS_ROUTES.filter(route=>route.from===region.id||route.to===region.id);
    const status=current?'◆ VOCÊ ESTÁ AQUI':discovered?'✓ REGIÃO DESCOBERTA':region.playable?'◇ JOGÁVEL · NÃO VISITADA':'⌑ TERRITÓRIO PLANEJADO';
    const row=(label:string,text:string)=>`<div class="atlas-fact"><dt>${label}</dt><dd>${safe(text)}</dd></div>`;
    const el=this.host.querySelector('#atlas-detail')!;
    el.innerHTML=`<div class="atlas-region-status ${region.playable?'available':'planned'}">${status}</div><span class="atlas-chapter">${safe(region.chapter)}</span><h3>${safe(region.name)}</h3><div class="atlas-palette" aria-label="Paleta regional">${region.palette.map(color=>`<span style="background:${color}" title="${color}"></span>`).join('')}<span>${safe(region.biome)}</span></div><p class="atlas-lore">${safe(region.lore)}</p><p class="atlas-progression">${safe(region.progression)}</p>${region.playable?'<button id="atlas-see-local" class="atlas-local-button">Ver caminhos locais <span>↗</span></button>':'<p class="atlas-planned-note">Conteúdo de planejamento. Inimigos, recursos e encontros abaixo ainda não foram implementados nesta região.</p>'}<dl class="atlas-facts">${row('Clima',region.climate)}${row('Atmosfera',region.atmosphere)}${row('Habitantes hostis',region.enemies.join(' · '))}${row('Recursos',region.resources.join(' · '))}${row('Armas e ofícios',region.weapons)}${row('Vozes da região',region.npcs.join(' · '))}${row('Lugares de interesse',region.dungeons.join(' · '))}${row('Encontro marcante',region.boss)}${row('Fenômeno natural',region.event)}${row('Rumor',region.secret)}</dl><div class="atlas-connections"><span>CONEXÕES GEOGRÁFICAS</span>${routes.length?routes.map(route=>`<p>${route.kind==='sea'?'≈':route.kind==='depth'?'↓':'—'} ${safe(atlasRegion(route.from===region.id?route.to:route.from).name)} <small>${route.playable?'Rota aberta':'Planejada'}</small></p>`).join(''):'<p>As rotas ainda não foram registradas.</p>'}</div>`;
    el.querySelector('#atlas-see-local')?.addEventListener('click',()=>{this.localRegion=region.maps.includes(this.player?.region as RegionId)?this.player!.region:region.maps[0];this.setMode('local');});
  }

  private worldSVG(): string {
    const mountains=[[278,154],[296,169],[315,144],[324,183],[367,124],[397,100],[423,105],[450,116],[478,127],[512,207],[533,189],[564,201],[584,224]];
    const trees=[[307,307],[291,327],[315,348],[364,310],[382,338],[365,367],[371,208],[391,230],[415,213],[453,234],[432,252],[402,254],[458,208],[337,298],[354,286]];
    const swamps=[[390,408],[412,429],[437,389],[448,444],[409,460]];
    const routes=ATLAS_ROUTES.map(route=>{
      const a=atlasRegion(route.from),b=atlasRegion(route.to);
      const bend=route.kind==='sea'?42:route.kind==='depth'?-28:8;
      return `<path class="atlas-route ${route.playable?'route-open':''} route-${route.kind}" d="M${a.x} ${a.y} Q${(a.x+b.x)/2+bend} ${(a.y+b.y)/2-14} ${b.x} ${b.y}"/>`;
    }).join('');
    return `<svg id="world-atlas-svg" viewBox="0 0 940 645" xmlns="${NS}" aria-label="Mapa geográfico de Narulem: duas macro-regiões jogáveis e dez regiões planejadas" role="img">
      <defs><pattern id="atlas-water" width="44" height="30" patternUnits="userSpaceOnUse"><path d="M2 18q5-3 10 0t10 0m12-12q4-2 8 0" fill="none" stroke="#637a7280" stroke-width=".8"/></pattern><pattern id="atlas-hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="#81745230" stroke-width=".8"/></pattern><symbol id="atlas-mountain" viewBox="0 0 35 30"><path d="M2 28L17 2L33 28L22 24L16 27L9 24Z" fill="#b4ab8a" stroke="#645f4d" stroke-width="1.1"/><path d="M17 2L14 12L20 16L18 25M9 16L14 17L17 12" fill="none" stroke="#6a6651" stroke-width=".8"/></symbol><symbol id="atlas-tree" viewBox="0 0 22 30"><path d="M11 2L4 13L7 13L1 24L10 24L10 29L13 29L13 24L21 24L15 13L18 13Z" fill="#819276" stroke="#526e58" stroke-width=".8"/><path d="M11 6L11 22M7 17L11 20L15 16" fill="none" stroke="#55705a" stroke-width=".7"/></symbol><symbol id="atlas-marsh" viewBox="0 0 26 18"><path d="M2 14Q8 10 15 14T25 14M8 11L7 2M7 7L3 4M15 12L17 2M17 7L22 4" fill="none" stroke="#6d7e60" stroke-width="1.2"/></symbol></defs>
      <rect width="940" height="645" fill="#bdc2a7"/><rect width="940" height="645" fill="url(#atlas-water)" opacity=".55"/>
      <path d="M115 266L137 226L174 217L203 232L216 188L248 136L280 112L312 122L334 148L344 113L370 104L379 74L412 58L439 74L458 60L484 87L514 104L496 141L510 169L535 146L570 165L597 155L632 183L644 219L624 247L638 277L608 316L571 325L556 352L580 365L617 360L645 398L637 437L605 470L561 484L530 508L487 483L451 480L415 499L379 474L356 436L329 400L292 382L276 351L238 359L199 368L160 345L140 307L117 283Z" fill="#d8c9a3" stroke="#758071" stroke-width="5" stroke-linejoin="round"/>
      ${ATLAS_REGIONS.filter(r=>r.id!=='hidden').map(r=>`<path class="atlas-territory ${r.playable?'territory-playable':'territory-planned'}" data-atlas-region="${r.id}" d="${r.territory}" fill="${r.palette[0]}" fill-opacity="${r.playable?'.42':'.25'}" stroke="#756b5266" stroke-width="1.2"/>`).join('')}
      <path d="${atlasRegion('hidden').territory}" fill="url(#atlas-hatch)" stroke="#7b82644d" stroke-dasharray="4 6"/>
      <path d="M410 132C402 167 424 184 416 210S397 250 379 274S373 316 398 347S404 390 426 415S446 460 453 481" fill="none" stroke="#749c9c" stroke-width="4"/><path d="M319 199Q315 240 337 262T377 290M537 293Q493 317 459 327T398 347" fill="none" stroke="#83a4a0" stroke-width="2.5"/>
      ${mountains.map(([x,y])=>`<use href="#atlas-mountain" x="${x}" y="${y}" width="35" height="30"/>`).join('')}
      ${trees.map(([x,y])=>`<use href="#atlas-tree" x="${x}" y="${y}" width="22" height="30"/>`).join('')}
      ${swamps.map(([x,y])=>`<use href="#atlas-marsh" x="${x}" y="${y}" width="26" height="18"/>`).join('')}
      <g fill="none" stroke="#a08a63" stroke-width="1.6" opacity=".7"><path d="M520 409q22-25 43 0m-22 16q23-26 49-2m-26 25q22-22 43-1m-45-57q17-17 36 0"/><path d="M717 211v-23h10v23m7 0v-30h13v30m13 0v-20h10v20M701 219h87M524 263l14 17-8 16m39-77l-7 20 11 9m-41 58l18 12-2 16"/></g>
      ${routes}
      <path d="M139 489H371V606H139Z" fill="#d5c5a017" stroke="#82735166" stroke-dasharray="3 5"/><text x="255" y="493" class="atlas-inset-title">CAMADAS PROFUNDAS</text>
      <text x="704" y="112" class="atlas-ocean-label" transform="rotate(-8 704 112)">MAR DE ORVAL</text><text x="58" y="412" class="atlas-ocean-label" transform="rotate(-80 58 412)">OCEANO DAS CARTAS</text><text x="713" y="560" class="atlas-ocean-label">MAR DO CREPÚSCULO</text>
      <g class="atlas-compass" transform="translate(841 92)"><circle r="33" fill="none" stroke="#7d795b66"/><path d="M0-42L7-7L0 0L-7-7ZM42 0L7 7L0 0L7-7ZM0 42L-7 7L0 0L7 7ZM-42 0L-7-7L0 0L-7 7Z" fill="#786a46"/><path d="M0-42L0 0L-7-7M42 0L0 0L7-7M0 42L0 0L7 7M-42 0L0 0L-7 7" fill="#e4d6af"/><text y="-48" text-anchor="middle">N</text><text x="51" y="5">L</text><text y="61" text-anchor="middle">S</text><text x="-60" y="5">O</text></g>
      ${ATLAS_REGIONS.map(r=>`<g class="atlas-marker ${r.playable?'marker-playable':'marker-planned'}" data-atlas-region="${r.id}" role="button" tabindex="0" aria-label="${safe(r.name)}"><title>${safe(r.name)} · ${r.playable?'Jogável':'Planejada'}</title><circle class="atlas-current-halo" cx="${r.x}" cy="${r.y}" r="15"/><circle class="atlas-marker-dot" cx="${r.x}" cy="${r.y}" r="7"/><text x="${r.x}" y="${r.y+4}" class="atlas-marker-number">${r.stage||'?'}</text><rect x="${r.labelX-100}" y="${r.labelY-22}" width="200" height="36" fill="transparent"/><text class="atlas-region-label" text-anchor="middle" x="${r.labelX}" y="${r.labelY}">${safe(r.shortName)}</text>${r.playable?`<text class="atlas-playable-label" x="${r.labelX}" y="${r.labelY+16}" text-anchor="middle">JOGÁVEL</text>`:''}</g>`).join('')}
      <rect x="13" y="13" width="914" height="619" fill="none" stroke="#86764f88" stroke-width="1"/><rect x="19" y="19" width="902" height="607" fill="none" stroke="#86764f33" stroke-width="1"/><text x="465" y="619" text-anchor="middle" class="atlas-cartographer">NARULEM · CARTA DAS ROTAS CONHECIDAS E DOS HORIZONTES POSSÍVEIS</text>
    </svg>`;
  }

  private renderLocal(): void {
    const region=REGIONS[this.localRegion],player=this.player,known=!!player?.discoveredRegions.includes(region.id);
    (this.host.querySelector('#local-region-select') as HTMLSelectElement).value=region.id;
    this.host.querySelector('#local-map-name')!.textContent=region.name;
    const weather=this.world?.environments.find(e=>e.region===region.id);
    const key=[region.id,known,JSON.stringify(player?.elyraQuest),player?.elyraSecretFound,weather?.kind].join('|');
    const pos=(x:number,y:number)=>({x:45+x/region.width*950,y:35+y/region.height*270});
    if (key!==this.localKey) {
      this.localKey=key;
      const points:{point:ElyraPoint;kind:string;done?:boolean}[]=[];
      if (known) {
        for (const npc of region.npcs) points.push({point:{...npc,id:npc.id},kind:'npc'});
        if (region.id==='elyra') {
          for (const totem of ELYRA_POINTS.totems) points.push({point:totem,kind:'totem',done:player?.elyraQuest.totems.includes(totem.id)});
          points.push({point:ELYRA_POINTS.ruinedArch,kind:'ruin'},{point:ELYRA_POINTS.flower,kind:'flora',done:player?.elyraQuest.flowerCollected},{point:ELYRA_POINTS.elite,kind:'elite',done:player?.elyraQuest.eliteDefeated});
          if (player?.elyraSecretFound) points.push({point:ELYRA_POINTS.secret,kind:'secret',done:true});
        }
      }
      const ground=pos(0,region.groundY).y;
      this.host.querySelector('#local-map-canvas')!.innerHTML=`<svg id="local-atlas-svg" viewBox="0 0 1040 360" xmlns="${NS}" role="img" aria-label="Mapa lateral de ${safe(region.name)}"><defs><pattern id="local-soil" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L9 0" stroke="#8b805244"/></pattern></defs><rect width="1040" height="360" fill="#d7c8a0"/><path d="M45 ${ground+7}H995V320H45Z" fill="url(#local-soil)"/><path d="M45 ${ground}H995" stroke="#858964" stroke-width="4"/>${known?region.platforms.map(p=>{const a=pos(p.x,p.y);return `<path d="M${a.x} ${a.y}h${p.w/region.width*950}" stroke="#7a8060" stroke-width="6"/><path d="M${a.x} ${a.y+7}h${p.w/region.width*950}" stroke="#9c9c76" stroke-width="2"/>`;}).join(''):''}<path d="M65 ${ground-12}Q280 ${ground-38} 505 ${ground-12}T975 ${ground-12}" fill="none" stroke="#b39152" stroke-width="2" stroke-dasharray="5 5"/>${known?region.portals.map(portal=>{const p=pos(portal.x,portal.y);return `<g class="local-portal"><path d="M${p.x-8} ${p.y}v-22q8-11 16 0v22" fill="#95a895" stroke="#4f7868" stroke-width="2"/><text x="${p.x}" y="${p.y+28}" text-anchor="${portal.x<region.width/2?'start':'end'}">${safe(portal.label)}${portal.locked&&player?.quest.status!=='COMPLETED'?' · bloqueado':' →'}</text></g>`;}).join(''):''}${points.map(({point,kind,done},i)=>{const p=pos(point.x,point.y);return `<g class="local-poi poi-${kind} ${done?'poi-done':''}"><path d="M${p.x} ${p.y-11}v-19" stroke="#8b7d57"/><circle cx="${p.x}" cy="${p.y-38}" r="13" fill="${done?'#8f9e78':'#e9d8ad'}" stroke="#847346" stroke-width="1.5"/><text x="${p.x}" y="${p.y-33}" text-anchor="middle">${done?'✓':kind==='npc'?'♧':kind==='elite'?'✦':kind==='flora'?'❧':kind==='ruin'?'⌂':kind==='secret'?'◆':String(i+1)}</text><title>${safe(point.name)}</title></g>`;}).join('')}<g id="local-player-marker"><circle r="10" fill="#2e7968" stroke="#fff2c9" stroke-width="3"/><path d="M-4-17L0-11L4-17Z" fill="#2e7968"/></g><text x="45" y="337" class="local-map-weather">${known?`${weather?weatherNames[weather.kind]:'Ambiente registrado'} · ${region.width} unidades de largura`:'REGIÃO NÃO VISITADA · OS PONTOS SERÃO REGISTRADOS AO CHEGAR'}</text><text x="995" y="337" text-anchor="end" class="local-map-weather">${region.id==='elyra'?'ROTA DO ORVALHO → AURAL':'REGISTRO DOS VIAJANTES'}</text></svg>`;
      const list=this.host.querySelector('#local-map-points')!;list.replaceChildren();
      for (const {point,kind,done} of points) {
        const entry=document.createElement('div');entry.className=`local-poi-entry ${done?'done':''}`;
        const icon=document.createElement('span');icon.textContent=done?'✓':kind==='npc'?'♧':kind==='elite'?'✦':kind==='flora'?'❧':'◇';
        const name=document.createElement('span');name.textContent=point.name;entry.append(icon,name);list.append(entry);
      }
      if (!known) list.textContent='Explore a região para registrar seus caminhos e pontos de interesse.';
    }
    const marker=this.host.querySelector<SVGElement>('#local-player-marker');
    if (marker) { marker.classList.toggle('hidden',player?.region!==region.id);if(player){const p=pos(player.x,player.y);marker.setAttribute('transform',`translate(${p.x} ${p.y-8})`);} }
  }
}
