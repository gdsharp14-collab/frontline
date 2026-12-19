// Plays computer-only games on the Earth map in index.html and prints win rates.
// Usage: node tools/earthmap/balance.js [games]   (HTML=path/to/other.html to test another copy of the game)
const fs=require('fs'),path=require('path'),vm=require('vm');
const html=fs.readFileSync(process.env.HTML||path.join(__dirname,'..','..','index.html'),'utf8');
const a=html.indexOf("'use strict';"),b=html.indexOf('// ================= drawing');
const ctx={module:{exports:{}},console,Math,Map,Set,Uint8Array,Float64Array,JSON,Object,Array,Number,String};
vm.createContext(ctx);vm.runInContext(html.slice(a,b),ctx);
const E=ctx.module.exports,M=E.getMap(),N=+process.argv[2]||100;
const wins=[0,0,0],out=[0,0,0],cities=[0,0,0],first=[];
for(let i=0;i<N;i++){
  const g=E.newGame(M,{cpu:true});g.players[0].ai=true;g.players[0].uid='ai';
  E.advance(g);
  (g.winners||[]).forEach(f=>wins[f]+=1/g.winners.length);
  g.players.forEach((p,f)=>{if(!p.alive)out[f]++;cities[f]+=E.cityCount(g,f)});
  const e=g.log.find(e=>/Battle/.test(e.m)&&!/Neutral/.test(e.m));first.push(e?e.t:99);
}
const pc=v=>(100*v/N).toFixed(0)+'%';
console.log(`${N} games. Wins Red ${pc(wins[0])} · Blue ${pc(wins[1])} · Green ${pc(wins[2])}`);
console.log(`Eliminated: Red ${out[0]} · Blue ${out[1]} · Green ${out[2]}. Average cities at the end: ${cities.map(c=>(c/N).toFixed(1)).join(' · ')}`);
console.log(`First battle between two factions, median turn: ${first.sort((x,y)=>x-y)[N>>1]}`);
