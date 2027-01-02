// Ilha Viva: cada área da plataforma constrói uma parte da ilha
(()=>{
const ler=k=>{try{return JSON.parse(localStorage.getItem('viva_'+k+'_v1'))}catch(e){return null}};
const arr=k=>{const v=ler(k);return Array.isArray(v)?v:[]};
const get=k=>{try{return localStorage.getItem('vivaUI_'+k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem('vivaUI_'+k,v)}catch(e){}};
const dia=(d=new Date())=>d.toLocaleDateString('en-CA');
const FASES=[['Acampamento',0],['Cabana',150],['Casa',500],['Sobrado',1200],['Castelo',2500]];
const PARTES=[['habitos','Árvores',1,'cumpra um hábito','habitos'],['tarefas','Flores',1,'conclua uma tarefa','agenda'],['diario','Lago',1,'escreva no diário','diario'],['estudos','Farol',30,'estude 30 minutos','aprendizado'],['projetos','Moinho',1,'avance num projeto','projetos'],['financas','Baú',1,'registre uma movimentação','financas'],['memorias','Balão',1,'guarde uma memória','memorias'],['metas','Bandeiras',1,'conclua uma meta','metas']];
function dados(){
 const H=arr('habitos'),A=H.filter(h=>h.status!=='paused'),C=H.flatMap(h=>h.completions||[]),G=arr('metas'),J=arr('diario'),S=arr('aprendizado').flatMap(x=>x.sessions||[]),feitas=l=>l.filter(x=>x.done).length,min=l=>l.reduce((a,s)=>a+(+s.minutes||0),0),hoje=dia();
 const n={habitos:C.length,tarefas:feitas(arr('agenda')),diario:J.length,estudos:min(S),projetos:feitas(arr('projetos').flatMap(p=>p.tasks||[])),financas:((ler('financas')||{}).transactions||[]).length,memorias:arr('memorias').length,metas:G.filter(g=>g.status==='completed').length};
 const perfeitos=A.length?[...new Set(C)].filter(d=>A.every(h=>(h.completions||[]).includes(d))).length:0;
 const xp=n.habitos*10+n.tarefas*15+n.diario*15+Math.floor(n.estudos/5)+n.projetos*10+n.financas*5+n.memorias*20+n.metas*100+feitas(G.flatMap(g=>g.steps||[]))*20+perfeitos*30;
 const ativos=new Set([...C,...J.map(x=>x.date),...S.map(x=>x.date)]),d=new Date();let seq=0;
 if(!ativos.has(dia(d)))d.setDate(d.getDate()-1);
 while(ativos.has(dia(d))){seq++;d.setDate(d.getDate()-1)}
 const missoes=[['Cumpra todos os hábitos de hoje','+30 de bônus',A.length>0&&A.every(h=>(h.completions||[]).includes(hoje)),'habitos'],['Escreva no diário','+15 XP',J.some(x=>x.date===hoje),'diario'],['Estude por 20 minutos','+4 XP',min(S.filter(x=>x.date===hoje))>=20,'aprendizado']];
 return {n,xp,seq,missoes};
}
const rep=(q,f)=>Array.from({length:q},(_,i)=>f(i)).join('');
const r=(x,y,w,h,c,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${c}"/>`;
const p=(d,c='var(--g)')=>`<path d="${d}" style="fill:${c}"/>`;
const pop=(c,i=0)=>`<g class="pop" style="animation-delay:${i*.08}s">${c}</g>`;
const em=(x,y,c)=>`<g transform="translate(${x} ${y})">${c}</g>`;
function cena(d,f){
 const h=new Date().getHours(),noite=h<5||h>=19,n=d.n;
 const ceu=noite?'#0f1b3d,#3d4a7a':h<8?'#8fb8e8,#ffd3a8':h<17?'#6fbdf0,#dff4ff':'#6b5b95,#ffb27a';
 const jan=(x,y)=>r(x,y,20,22,noite?'#ffd76a':'#a8d8f0'),porta=y=>r(388,y,24,305-y,'#6b4226',10);
 const casa=[
  p('M342 305L400 228L458 305Z')+p('M382 305L400 258L418 305Z','#2b1d12')+em(488,305,r(-15,-5,30,6,'#6b4226')+'<path class="chama" d="M-9-5Q-8-22 0-32Q9-18 9-5Z" fill="#ff9b2f"/>'),
  r(356,244,88,61,'#b9824f')+p('M342 250L400 202L458 250Z')+jan(365,260)+porta(265),
  r(428,175,16,38,'#9c5b45')+r(340,225,120,80,'#f4e3c1')+p('M322 232L400 168L478 232Z')+jan(352,245)+jan(428,245)+porta(258),
  r(434,138,16,42,'#9c5b45')+r(335,188,130,117,'#f4e3c1')+p('M316 194L400 130L484 194Z')+[205,250].map(y=>jan(350,y)+jan(430,y)).join('')+jan(390,205)+porta(255),
  r(345,190,110,115,'#d9d4c7')+rep(6,i=>r(345+i*19,178,13,14,'#d9d4c7',1))+r(305,155,46,150,'#cbc4b3')+r(449,155,46,150,'#cbc4b3')+p('M298 158L328 98L358 158Z')+p('M442 158L472 98L502 158Z')+jan(318,180)+jan(462,180)+jan(365,215)+jan(415,215)+porta(258)][f];
 return `<div class="ceu" style="background:linear-gradient(${ceu})"><svg viewBox="0 0 800 450" role="img" aria-label="Sua ilha na fase ${FASES[f][0]}">
 <circle class="pisca" cx="90" cy="75" r="32" fill="${noite?'#eef0ff':'#ffd23f'}"/>
 ${noite?rep(30,i=>`<circle class="pisca" style="animation-delay:-${i%5*.6}s" cx="${i*137%800}" cy="${i*61%190}" r="1.6" fill="#fff"/>`):''}
 ${rep(3,i=>`<g class="nuvem" style="animation-delay:-${i*14}s;opacity:${noite?.25:.85}">${em(0,55+i*38,'<ellipse rx="46" ry="15" fill="#fff"/><circle cx="-10" cy="-10" r="18" fill="#fff"/><circle cx="16" cy="-6" r="13" fill="#fff"/>')}</g>`)}
 <g class="ilha"><path d="M85 302C130 380 230 385 275 408C320 440 360 405 410 432C470 450 500 398 560 395C640 385 700 350 715 302Z" fill="#87603f"/>
 <ellipse cx="400" cy="305" rx="316" ry="54" fill="#4f9a50"/><ellipse cx="400" cy="298" rx="308" ry="46" fill="#7cc36e"/><path d="M389 303h22l22 40h-60z" fill="#e8d3a2"/>
 ${n.projetos?em(128,298,pop('<path d="M-16 0L-9-60H9L16 0Z" fill="#e8d8bf"/>')+em(0,-60,'<g class="gira">'+r(-4,-40,8,80,'#8a6246')+r(-40,-4,80,8,'#8a6246')+'</g>')):''}
 ${n.estudos>=30?em(662,300,pop('<path d="M-15 0L-9-68H9L15 0Z" fill="#fff"/><path d="M-13-22h26l2 12h-30zM-11-50h22l2 12h-26z" fill="#e0554d"/><circle cy="-76" r="9" fill="#ffd84d"/>')+'<path class="pisca" d="M0-76L-110-108V-50Z" fill="#fff3a0" opacity=".4"/>'):''}
 ${pop(casa,2)}
 ${f==2||f==3?rep(3,i=>`<circle class="fumaca" style="animation-delay:-${i}s" cx="${f==2?436:442}" cy="${f==2?170:132}" r="7" fill="#fff"/>`):''}
 ${rep(Math.min(6,Math.ceil(n.habitos/5)),i=>{const [x,y]=[[185,292],[242,272],[292,262],[545,264],[598,282],[145,322]][i];return em(x,y,pop(`<g class="balanca" style="animation-delay:-${i*.7}s">${r(-4,-30,8,30,'#7a5238')}<circle cy="-48" r="22" fill="#3f9d5a"/><circle cx="-13" cy="-35" r="15" fill="#4fb06a"/><circle cx="13" cy="-35" r="15" fill="#358a4e"/></g>`,i))})}
 ${n.diario?`<ellipse cx="232" cy="322" rx="${Math.min(70,38+n.diario*3)}" ry="16" fill="#54b2e6"/><ellipse class="onda" cx="232" cy="322" rx="36" ry="10" fill="none" stroke="#fff" stroke-width="2"/>`+em(222,316,'<path class="peixe" d="M0 0q9-8 18 0q-9 8-18 0l-7 6V-6z" fill="#ff8f4d"/>'):''}
 ${rep(Math.min(14,n.tarefas),i=>em(300+i*73%220,322+i*31%22,pop(`<path d="M0 0v10" stroke="#2f7a45" stroke-width="2"/><circle r="5" fill="${['#ff7aa2','#ffd23f','#b58cff','#fff'][i%4]}"/><circle r="2" fill="#f59e0b"/>`,i)))}
 ${n.financas?em(525,326,pop(r(-17,-14,34,18,'#9a6236')+p('M-17-14q17-18 34 0z','#7d4c28')+r(-3,-17,6,10,'#f2c14e')+'<circle class="pisca" cx="15" cy="-26" r="4" fill="#ffe27a"/>')):''}
 ${rep(Math.min(5,n.metas),i=>em(470+i*17,302,pop('<path d="M0 0v-40" stroke="#5b4636" stroke-width="3"/>'+p('M1-40l16 6-16 8z'),i)))}
 </g>
 ${n.memorias?em(668,95,'<g class="flutua"><ellipse rx="30" ry="36" style="fill:var(--g)"/><ellipse rx="12" ry="36" style="fill:var(--g2)"/><path d="M-18 28L-7 54M18 28L7 54" stroke="#6b4a32" stroke-width="2"/>'+r(-9,54,18,13,'#a9743f')+'</g>'):''}
 ${rep(Math.min(14,d.seq*2),i=>`<circle class="voa" style="animation-delay:-${i*.6}s" cx="${150+i*149%520}" cy="${190+i*47%120}" r="3" fill="#fff27a"/>`)}
 </svg></div>`;
}
const card=document.createElement('section');card.className='card s12 ilha-card';
let previa=false,limpa;
function desenhar(d,animar){
 let f=0;FASES.forEach((x,i)=>{if(d.xp>=x[1])f=i});
 const prox=FASES[f+1],pct=prox?(d.xp-FASES[f][1])/(prox[1]-FASES[f][1])*100:100;
 card.innerHTML=`<div class="topo-ilha"><div><h2>Ilha Viva</h2><span class="muted">Fase ${f+1} de 5: ${FASES[f][0]}${previa?' (prévia)':''}</span></div><div class="chips"><span>⭐ ${d.xp} XP</span><span>🔥 ${d.seq} ${d.seq==1?'dia seguido':'dias seguidos'}</span><button type="button" ${previa?'disabled':''}>▶ Ver como evolui</button></div></div>
 ${cena(d,f)}<div class="nivel"><i style="width:${pct}%"></i></div><span class="muted">${prox?`Faltam ${prox[1]-d.xp} XP para a próxima fase: ${prox[0]}.`:'Você chegou à fase máxima.'}</span>
 <div class="missoes">${d.missoes.map(([t,s,ok,u])=>`<a href="${u}.html" class="${ok?'ok':''}"><b>${ok?'✓':'○'}</b><span>${t}<small>${ok?'Missão cumprida':s}</small></span></a>`).join('')}</div>
 <div class="partes">${PARTES.map(([k,nome,m,como,u])=>{const ok=d.n[k]>=m;return `<a href="${u}.html" class="${ok?'ok':''}"><span>${ok?'':'🔒 '}${nome}<small>${ok?'na sua ilha':como}</small></span></a>`}).join('')}</div>`;
 card.querySelector('button').onclick=evolucao;
 if(animar){card.classList.add('novo');clearTimeout(limpa);limpa=setTimeout(()=>card.classList.remove('novo'),2000)}
 return f;
}
function efeito(classe,html,ms){const e=document.createElement('div');e.className=classe;e.innerHTML=html;document.body.append(e);setTimeout(()=>e.remove(),ms)}
const festa=t=>efeito('festa',rep(70,i=>`<i style="left:${i*37%100}%;background:hsl(${i*47%360} 80% 60%);animation-delay:${i%10*.09}s"></i>`)+`<b>${t}</b>`,3800);
function atualizar(animar){
 const d=dados(),f=desenhar(d,animar),xp=get('xp'),fase=get('fase');
 if(xp!==null&&d.xp>+xp)efeito('ganho',`+${d.xp-xp} XP`,2500);
 if(fase!==null&&f>+fase)festa(`Sua ilha evoluiu: ${FASES[f][0]}!`);
 set('xp',d.xp);set('fase',f);
}
function evolucao(){
 previa=true;let i=0;
 const passo=()=>{
  if(i>4){previa=false;desenhar(dados(),true);return}
  desenhar({xp:FASES[i][1],seq:i*2,missoes:dados().missoes,n:{habitos:(i+1)*5,tarefas:i*3+2,diario:i,estudos:i>1?60:0,projetos:i>1?1:0,financas:i>0?1:0,memorias:i>2?1:0,metas:i}},true);
  if(i==4)festa('Este é o seu Castelo!');
  i++;setTimeout(passo,2200);
 };passo();
}
document.head.insertAdjacentHTML('beforeend',`<style>
.ilha-card{overflow:hidden}.topo-ilha{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-bottom:14px}.topo-ilha h2{margin:0}
.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.chips>*{background:var(--soft);color:var(--ink);border:0;border-radius:99px;padding:6px 14px;font:inherit;font-size:14px}.chips button{background:var(--g);color:var(--bg);cursor:pointer}
.ceu{border-radius:18px;overflow:hidden}.ceu svg{display:block;width:100%;max-height:540px}
.nivel{height:14px;background:var(--soft);border-radius:99px;overflow:hidden;margin:14px 0 6px}.nivel i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--g2),var(--g));animation:enche 1.4s ease-out}
.missoes,.partes{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:14px}.partes{grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}
.ilha-card a{display:flex;gap:10px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:10px 12px;color:inherit;text-decoration:none;transition:transform .2s,border-color .2s}.ilha-card a:hover{transform:translateY(-3px);border-color:var(--g)}
.ilha-card a.ok{background:var(--soft);border-color:var(--g2)}.ilha-card small{display:block;color:var(--mut);font-size:12px}.partes a:not(.ok){border-style:dashed}
.pop,.balanca,.chama{transform-box:fill-box;transform-origin:50% 100%}.gira,.onda{transform-box:fill-box;transform-origin:center}
.novo .pop{animation:pop .8s cubic-bezier(.3,1.6,.5,1) both}.balanca{animation:balanca 4s ease-in-out infinite alternate}.gira{animation:gira 6s linear infinite}
.ilha{animation:pairar 6s ease-in-out infinite alternate}.flutua{animation:pairar 3.5s ease-in-out infinite alternate}.nuvem{animation:deriva 42s linear infinite}.pisca{animation:pisca 2.2s ease-in-out infinite alternate}
.fumaca{animation:fumo 3s ease-out infinite}.chama{animation:chama .35s ease-in-out infinite alternate}.peixe{animation:pula 4s ease-in-out infinite}.voa{animation:voa 4s ease-in-out infinite alternate}.onda{animation:onda 3s ease-out infinite}
.ganho{position:fixed;left:50%;top:40%;translate:-50%;z-index:60;font-size:40px;font-weight:800;color:var(--g);text-shadow:0 2px 12px var(--card);pointer-events:none;animation:ganho 2.4s ease-out forwards}
.festa{position:fixed;inset:0;z-index:60;overflow:hidden;pointer-events:none}.festa i{position:absolute;top:-20px;width:9px;height:15px;border-radius:2px;animation:cai 2.8s ease-in forwards}
.festa b{position:absolute;left:50%;top:35%;translate:-50%;width:max-content;max-width:90vw;background:var(--card);color:var(--ink);padding:16px 26px;border-radius:16px;box-shadow:0 14px 40px #0005;font-size:20px;text-align:center}
@keyframes pop{from{transform:scale(0)}}@keyframes balanca{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}@keyframes gira{to{transform:rotate(360deg)}}@keyframes pairar{to{transform:translateY(-10px)}}
@keyframes deriva{from{transform:translateX(-90px)}to{transform:translateX(890px)}}@keyframes pisca{from{opacity:.2}}@keyframes fumo{to{transform:translate(16px,-48px);opacity:0}}@keyframes chama{to{transform:scale(.85,1.2)}}
@keyframes pula{0%,55%,100%{transform:translate(0,6px);opacity:0}65%{transform:translate(8px,-28px) rotate(-30deg);opacity:1}75%{transform:translate(22px,2px) rotate(45deg);opacity:1}76%{opacity:0}}
@keyframes voa{to{transform:translate(20px,-24px);opacity:.3}}@keyframes onda{from{transform:scale(.2)}to{transform:scale(1);opacity:0}}@keyframes enche{from{width:0}}@keyframes ganho{to{transform:translateY(-100px);opacity:0}}@keyframes cai{to{transform:translateY(105vh) rotate(720deg)}}
@media(prefers-reduced-motion:reduce){.ilha-card *,.festa *,.ganho{animation:none!important}}
</style>`);
const colar=()=>document.querySelector('#main .grid')?.prepend(card);
const original=window.render;
window.render=(...a)=>{original(...a);colar();if(!previa)atualizar(false)};
const capa=document.querySelector('.capa');if(capa&&!get('capa'))capa.style.display='none';
colar();atualizar(true);
})();
