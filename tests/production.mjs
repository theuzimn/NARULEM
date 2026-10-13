import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import WebSocket from 'ws';

const directory=mkdtempSync(join(tmpdir(),'narulem-build-'));
const child=spawn(process.execPath,['dist/server/server/src/index.js'],{env:{...process.env,PORT:'0',NARULEM_DB:join(directory,'test.sqlite'),NODE_ENV:'production',NARULEM_DEV:'1'},stdio:['ignore','pipe','pipe']});
let output='',socket;
child.stdout.on('data',data=>{output+=data.toString();});child.stderr.on('data',data=>{output+=data.toString();});
const until=async(predicate,label)=>{const start=Date.now();while(!predicate()){if(Date.now()-start>10000)throw new Error(`${label}: ${output}`);await new Promise(r=>setTimeout(r,20));}};
try{
 await until(()=>/http:\/\/localhost:(\d+)/.test(output),'compiled server boot');
 const port=Number(output.match(/http:\/\/localhost:(\d+)/)[1]);
 const response=await fetch(`http://127.0.0.1:${port}/`);assert.equal(response.status,200);assert((await response.text()).includes('Narulem'));
 const health=await(await fetch(`http://127.0.0.1:${port}/health`)).json();assert.equal(health.ok,true);
 socket=new WebSocket(`ws://127.0.0.1:${port}/ws`);const messages=[];
 socket.on('message',raw=>messages.push(JSON.parse(raw.toString())));
 await until(()=>socket.readyState===WebSocket.OPEN,'WebSocket open');
 socket.send(JSON.stringify({type:'login',name:'BuildTeste'}));
 await until(()=>messages.some(m=>m.type==='welcome'),'welcome');
 assert.equal(messages.find(m=>m.type==='welcome').dev,false);
 socket.send(JSON.stringify({type:'dev',command:'teleport',region:'arena'}));
 await until(()=>messages.some(m=>m.type==='error'),'production DEV rejected');
 console.log('PASS compiled Node server, static build, HTTP health, WebSocket login and production DEV denial.');
}finally{
 if(socket)socket.close();child.kill();
 await new Promise(resolve=>{if(child.exitCode!==null)resolve();else child.once('exit',resolve);});
 rmSync(directory,{recursive:true,force:true,maxRetries:3,retryDelay:100});
}
