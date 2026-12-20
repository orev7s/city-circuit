// Animation is a projection of committed moves, not a second rules engine.
export const SIZE=16;
export const tilePos=i=>i<=4?[1,i+1]:i<=8?[i-3,5]:i<=12?[5,13-i]:[17-i,1];
export function pathFor(e){return Array.from({length:e.dice[0]+e.dice[1]},(_,j)=>(e.from+j+1)%SIZE)}
export function newEvents(s,seen){if(s.moves<=seen)return [];const last=s.last,tail=(s.motion||[]).filter(e=>e.id>seen);if(tail.at(-1)?.id!==s.moves&&last){const to=s.players[last.who].position,from=(to-last.dice[0]-last.dice[1]+SIZE)%SIZE;tail.push({id:s.moves,who:last.who,from,to,dice:last.dice})}return tail.slice(-4)}
export function sequence(e,{reduced=false,elapsed=0}={}){const steps=pathFor(e),t=reduced?0:Math.max(100,420-elapsed),step=reduced?0:steps.length>9?63:85;return [{at:t,stage:'shown',dice:e.dice},...steps.map((position,i)=>({at:t+(reduced?0:30)+(i+1)*step,stage:'step',position})),{at:t+(reduced?0:30)+steps.length*step+(reduced?0:210),stage:'settled',position:e.to}]}
export const seatOffsets=[[-8,-6],[8,-6],[-8,7],[8,7]];
export function coords(i,who){const [r,c]=tilePos(i),[x,y]=seatOffsets[who];return {x:c*20-10,y:r*20-10,dx:x,dy:y}}
