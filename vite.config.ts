import { defineConfig } from 'vite';
export default defineConfig({
 root:'client',
 server:{port:5173,strictPort:true,proxy:{
  '/ws':{target:'ws://127.0.0.1:2567',ws:true,configure(proxy){
   // The server must distinguish a local browser from a LAN client behind this proxy.
   proxy.on('proxyReqWs',(outgoing,request)=>outgoing.setHeader('x-narulem-client-address',request.socket.remoteAddress??'unknown'));
  }},
  '/health':'http://127.0.0.1:2567'
 }},
 build:{outDir:'../dist/client',emptyOutDir:true}
});
