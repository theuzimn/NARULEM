export type BootState='boot'|'loading'|'menu'|'connecting'|'authenticating'|'syncing'|'world'|'error';
export class BootFlow {
 state:BootState='boot';
 private assets=0;private fonts=false;private scene=false;
 error='';
 get progress(){return this.assets*.8+(this.fonts?.1:0)+(this.scene?.1:0);}
 get ready(){return this.assets===1&&this.fonts&&this.scene;}
 assetProgress(value:number){this.assets=Math.max(this.assets,Math.min(1,Math.max(0,Number.isFinite(value)?value:0)));if(this.state==='boot')this.state='loading';}
 fontsReady(){this.fonts=true;}
 sceneReady(){this.scene=true;}
 showMenu(){if(!this.ready)return false;this.state='menu';this.error='';return true;}
 connect(){if(!this.ready||!['menu','error'].includes(this.state))return false;this.state='connecting';this.error='';return true;}
 authenticated(){if(this.state==='connecting'||this.state==='authenticating')this.state='syncing';}
 enterWorld(){if(!this.ready||this.state!=='syncing')return false;this.state='world';return true;}
 fail(message:string){this.error=message;this.state='error';}
}
