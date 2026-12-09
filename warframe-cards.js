/* Cartões de builds de Warframe (design B).
   WF.draw('b',{aura:m,exilus:m,mods:[m,...],arcanes:[a,...]})
   m = [estado, custo, polaridade, 'Linha1|Linha2', forma]  ou null (slot vazio)
   a = [estado, 'Linha1|Linha2']
   estado: ok | keep | new | riven | none    polaridade: mad vaz nar zen uni pen umb any ou '' */
(function(){
const P={
zen:"M45.0 29.3 L42.7 29.7 L32.2 37.2 L25.6 44.3 L25.6 46.1 L30.6 55.7 L32.0 65.0 L32.0 77.6 L29.3 91.7 L29.7 94.0 L33.8 90.4 L41.6 76.9 L46.6 58.9 L47.0 35.9Z M72.3 6.0 L60.7 12.8 L53.0 20.6 L56.8 26.5 L59.8 37.0 L59.6 66.9 L61.2 66.6 L65.3 62.3 L70.1 52.3 L71.9 45.0 L74.4 24.7 L73.9 7.4Z",
vaz:"M87.1 8.1 L85.5 8.6 L84.8 11.1 L76.0 21.9 L74.8 25.2 L64.5 37.6 L49.6 51.9 L30.4 65.5 L16.3 71.9 L7.3 74.0 L6.3 75.8 L17.5 84.0 L24.7 87.3 L40.6 91.4 L51.4 92.2 L68.1 90.2 L81.2 86.6 L92.7 81.9 L94.0 79.6 L89.4 75.3 L89.1 42.4Z M63.0 58.1 L64.8 78.1 L63.5 80.1 L53.7 80.4 L42.2 75.5 L42.2 74.2 L60.9 57.6Z",
nar:"M59.3 6.0 L28.3 19.7 L29.0 21.4 L38.8 23.5 L41.9 26.0 L41.6 92.6 L42.6 94.0 L69.8 81.9 L71.7 79.8 L63.7 78.2 L62.1 76.1 L60.9 7.4Z",
mad:"M7.9 16.6 L7.1 17.9 L8.1 19.1 L21.6 25.5 L41.0 42.2 L51.4 55.3 L61.3 71.2 L67.6 85.1 L69.9 93.2 L71.4 94.0 L81.0 84.6 L82.7 80.9 L83.3 75.5 L82.0 71.7 L57.0 42.2 L56.2 39.6 L57.0 38.9 L92.6 38.4 L92.1 35.3 L82.0 15.6 L79.0 7.0 L77.4 6.0 L76.2 6.8 L71.4 15.4 L68.8 17.4Z",
uni:"M64.1 12.7 L51.2 13.2 L35.9 16.8 L29.0 19.7 L22.8 23.8 L13.7 32.8 L8.1 44.7 L6.0 59.9 L8.8 74.6 L13.5 83.9 L17.6 87.3 L20.2 87.5 L22.5 83.7 L21.2 71.8 L22.3 59.7 L24.1 55.5 L28.5 52.5 L48.8 50.4 L71.5 50.9 L90.9 53.2 L93.7 52.5 L93.0 50.1 L80.3 45.0 L52.5 38.5 L48.3 36.2 L48.6 33.1 L51.9 29.7 L59.7 25.6 L64.1 21.7 L65.6 18.1Z",
pen:"M82.0 30.7 L79.6 30.5 L72.6 34.2 L69.4 34.7 L58.9 40.5 L57.9 43.3 L57.9 62.7 L58.6 63.7 L71.0 60.2 L82.4 54.8 L82.9 44.5Z M45.6 6.0 L19.2 17.7 L17.1 19.5 L18.5 20.9 L24.6 21.6 L26.4 24.4 L26.2 45.7 L28.1 94.0 L60.5 80.2 L59.3 78.6 L49.1 76.0 L46.7 74.2 L47.4 14.6 L47.0 7.9Z",
umb:"M12.5 6.0 L15.0 11.2 L16.1 16.4 L16.1 21.1 L13.0 33.9 L13.7 46.5 L17.5 53.5 L25.4 61.4 L38.0 67.2 L38.6 74.6 L42.2 80.7 L42.2 87.2 L43.1 89.9 L46.5 93.3 L51.9 94.0 L55.3 92.0 L57.1 89.3 L58.4 79.4 L61.8 74.0 L62.3 67.4 L65.0 65.6 L69.0 64.7 L76.9 59.6 L83.2 52.6 L86.1 46.7 L87.0 42.2 L87.0 31.2 L85.7 28.7 L83.9 17.5 L87.7 6.5 L83.0 8.5 L74.0 16.4 L73.7 17.9 L78.2 24.0 L79.6 28.5 L79.6 32.6 L78.0 39.1 L72.8 46.1 L62.5 52.8 L57.8 52.8 L54.8 48.1 L53.0 31.7 L51.7 30.1 L49.7 29.6 L48.1 30.8 L46.5 34.6 L46.7 40.9 L44.7 50.3 L42.7 53.3 L40.9 53.7 L32.6 50.6 L25.8 44.3 L22.9 40.0 L20.9 32.8 L21.3 27.2 L26.7 17.0 L23.6 13.2Z M51.7 68.1 L54.8 73.3 L54.8 84.3 L52.6 88.1 L50.1 89.3 L46.1 86.3 L45.6 73.3 L47.4 69.2Z",
any:"M86.0 40.6 L76.0 33.6 L69.0 31.0 L65.3 31.0 L64.8 32.6 L67.2 39.3 L67.4 47.9 L63.4 62.3 L55.9 72.5 L47.9 80.3 L36.0 87.8 L28.3 90.2 L26.9 92.9 L29.9 94.0 L40.1 94.0 L53.5 91.6 L62.3 88.1 L70.1 82.7 L80.6 71.5 L86.2 61.3 L88.1 46.5Z M73.1 7.3 L69.3 6.0 L61.5 6.0 L48.1 7.9 L37.9 11.6 L29.6 17.3 L19.4 28.3 L13.8 38.5 L11.9 47.6 L12.2 55.4 L13.8 59.1 L24.2 66.4 L31.0 69.0 L34.4 68.8 L35.0 66.9 L32.6 59.4 L32.6 50.8 L35.8 38.7 L44.6 26.7 L52.7 19.1 L59.1 14.6 L72.0 9.5Z"};
const C={ok:["var(--fill-success)","var(--text-success)"],keep:["var(--fill-warning)","var(--text-warning)"],new:["var(--fill-danger)","var(--text-danger)"],riven:["var(--fill-pro)","var(--text-pro)"],none:["var(--border-stronger)","var(--text-primary)"]};
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function draw(id,b){
const s=document.getElementById(id);let out='',defs='';
for(const k in C){const c=`stop-color:${C[k][0]}`;defs+=`<linearGradient id="wf${k}" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="118" y2="0"><stop offset="0" style="${c};stop-opacity:.05"/><stop offset=".5" style="${c};stop-opacity:1"/><stop offset="1" style="${c};stop-opacity:.05"/></linearGradient>`}
const txt=(x,y,t,fill,size=13)=>{out+=`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${fill};font-size:${size}px;font-weight:500">${esc(t)}</text>`};
const name=(cx,y,n,fill)=>{const l=n.split('|');l.forEach((t,i)=>txt(cx,y+(l.length>1?48+i*16:56),t,fill))};
function mod(x,y,m){
if(!m){out+=`<path transform="translate(${x},${y})" d="M12 8H114L124 18V76L114 86H12L2 76V18Z" style="fill:none;stroke:var(--border-stronger);stroke-dasharray:4 4"/>`;return}
const[st,cost,pol,n,forma]=m;
out+=`<g transform="translate(${x},${y})"><path d="M12 8H114L124 18V76L114 86H12L2 76V18Z" style="fill:var(--surface-2);stroke:var(--border-stronger)"/>${[49,63,77].map(q=>`<path d="M${q} 2l6 6-6 6-6-6Z" style="fill:${forma?'var(--fill-warning)':'var(--border-stronger)'}"/>`).join('')}<path d="M14 81H112" stroke="url(#wf${st})" style="stroke-width:3;fill:none"/></g>`;
txt(x+(pol?98:108),y+28,cost,"var(--text-secondary)",12);
if(pol==='?')txt(x+112,y+28,'?',"var(--text-secondary)",12);
if(P[pol])out+=`<path transform="translate(${x+104},${y+17}) scale(.14)" d="${P[pol]}" fill-rule="evenodd" style="fill:var(--text-secondary)"/>`;
name(x+63,y,n,C[st][1]);
}
function arc(x,y,[st,n]){
out+=`<g transform="translate(${x},${y})"><path d="M2 40C2 18 28 6 63 6S124 18 124 40V76L114 86H12L2 76Z" style="fill:var(--surface-2);stroke:var(--border-stronger)"/><path d="M14 81H112" stroke="url(#wf${st})" style="stroke-width:3;fill:none"/></g>`;
name(x+63,y,n,C[st][1]);
}
let y=0;
const top=[b.aura,b.exilus].filter(m=>m!==undefined);
if(top.length){top.forEach((m,i)=>mod((4-top.length)*69+i*138,y,m));y+=110}
const mods=b.mods||[];
mods.forEach((m,i)=>mod((i%4)*138,y+Math.floor(i/4)*98,m));
const arcs=b.arcanes||[];
arcs.forEach((a,i)=>arc(566,y+i*98,a));
const h=y+Math.max(Math.ceil(mods.length/4),arcs.length)*98;
s.setAttribute('viewBox',`0 0 ${arcs.length?692:540} ${h}`);
s.innerHTML=`<defs>${defs}</defs>${out}`;
}
window.WF={draw};
})();
