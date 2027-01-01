(()=>{
const R=document.documentElement,q=s=>document.querySelector(s);
const get=k=>{try{return localStorage.getItem('vivaUI_'+k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem('vivaUI_'+k,v);return true}catch(e){return false}};
const aplica=()=>{R.style.setProperty('--h',get('h')||150);const t=get('t');t?R.setAttribute('data-theme',t):R.removeAttribute('data-theme')};
aplica();
const paisagem=x=>`<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="800" height="300" style="fill:var(--soft)"/><circle class="sol" cx="${x}" cy="90" r="36" fill="#f2c14e"/><path style="fill:var(--g2)" d="M0 190Q150 90 330 180T800 130V300H0Z"/><path style="fill:var(--g)" d="M0 240Q220 150 430 230T800 210V300H0Z"/><path style="fill:var(--side)" d="M0 275Q260 225 500 272T800 262V300H0Z"/></svg>`;
document.querySelectorAll('[data-paisagem]').forEach(e=>e.innerHTML=paisagem(e.dataset.paisagem));
const main=q('main');
if(main){
 const c=document.createElement('div');c.className='capa';
 const f=document.createElement('input');f.type='file';f.accept='image/*';
 const pinta=()=>{const img=get('capa');c.innerHTML=(img?`<img src="${img}" alt="Sua capa">`:paisagem(620))+`<div><button type="button" data-a="trocar">Trocar capa</button>${img?'<button type="button" data-a="voltar">Usar ilustração</button>':''}</div>`};
 c.onclick=e=>{const a=e.target.dataset.a;if(a=='trocar')f.click();if(a=='voltar'){localStorage.removeItem('vivaUI_capa');pinta()}};
 f.onchange=async()=>{try{
  const b=await createImageBitmap(f.files[0]),k=Math.min(1,1200/b.width),v=document.createElement('canvas');
  v.width=b.width*k;v.height=b.height*k;v.getContext('2d').drawImage(b,0,0,v.width,v.height);
  if(!set('capa',v.toDataURL('image/jpeg',.72)))alert('Não há espaço no navegador para salvar essa foto.');
  pinta()}catch(e){alert('Não consegui abrir essa imagem.')}f.value=''};
 pinta();main.before(c);
}
q('.side-foot')?.insertAdjacentHTML('beforeend','<p style="margin-top:12px;display:flex;gap:14px"><a href="apresentacao.html">Apresentação</a><a href="login.html">Sair</a></p>');
const p=document.createElement('div');p.className='pintor';
p.innerHTML=`<div class="painel" hidden><b>Cor da plataforma</b><div>${[[150,'Verde'],[205,'Oceano'],[265,'Lavanda'],[335,'Rosa'],[15,'Terracota'],[40,'Âmbar']].map(([h,n])=>`<button type="button" data-h="${h}" title="${n}" aria-label="${n}" style="background:hsl(${h} 50% 40%)"></button>`).join('')}</div><input type="range" min="0" max="359" aria-label="Escolher outra cor"><div>${[['','Automático'],['light','Claro'],['dark','Escuro']].map(([t,n])=>`<button type="button" data-t="${t}">${n}</button>`).join('')}</div></div><button type="button" class="abre" aria-label="Personalizar cores">🎨</button>`;
document.body.append(p);
const r=p.querySelector('input');r.value=get('h')||150;
r.oninput=()=>{set('h',r.value);aplica()};
p.onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.className=='abre'){const d=p.firstChild;d.hidden=!d.hidden}
 if(b.dataset.h){set('h',b.dataset.h);r.value=b.dataset.h}
 if(b.dataset.t!==undefined)set('t',b.dataset.t);
 aplica()};
addEventListener('storage',aplica);
R.classList.add('entra');setTimeout(()=>R.classList.remove('entra'),1300);
})();
