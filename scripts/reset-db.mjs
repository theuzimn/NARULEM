import { existsSync, renameSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
const database=resolve('server/data/narulem.sqlite');
const stamp=new Date().toISOString().replaceAll(':','-');
if(!existsSync(database)){console.log('Nenhum banco de testes encontrado.');process.exit(0);}
// Keep a backup instead of deleting the user's progress. Run with the server stopped.
for(const suffix of ['', '-wal', '-shm']){
 const path=database+suffix;
 if(existsSync(path))renameSync(path,resolve(dirname(database),`narulem-backup-${stamp}.sqlite${suffix}`));
}
console.log('Banco preservado em backup. No próximo início, será criado um vale vazio. Use novos nomes ou remova as credenciais locais do site.');
