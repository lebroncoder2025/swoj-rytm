const $=s=>document.querySelector(s), dialog=$('dialog'), body=$('#body')
const heart='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21 3 12C-3 5 7 -1 12 6C17 -1 27 5 21 12Z"/></svg>'
$('.heart').innerHTML=heart
function logo(i,dark=false,profile=false){
 const [name,,, ,a,b]=designs[i]
 return `<svg role="img" aria-label="Symbol – ${name}" viewBox="${profile?"48 -22 224 224":"0 0 320 180"}" style="background:${dark?a:b};color:${dark?b:a}" fill="currentColor">${marks[i]}</svg>`
}
let fav=new Set()
try{fav=new Set(JSON.parse(localStorage.getItem('swoj-rytm-dance')||'[]').filter(i=>designs[i]))}catch{}
const like=i=>`<button class="like" data-like="${i}" aria-label="Ulubione – ${designs[i][0]}" aria-pressed="${fav.has(i)}">${heart}</button>`
function update(){
 $('#count').textContent=fav.size
 document.querySelectorAll('[data-like]').forEach(el=>el.setAttribute('aria-pressed',fav.has(+el.dataset.like)))
}
const order=[...newOrder,...Array.from({length:18},(_,i)=>i)]
let visible=order, sequence=order
const filters=['Wszystkie','Kizomba','Bachata','Solo']
const matches=(i,f)=>f===filters[0]||category(i)===f
$('#filters').innerHTML=filters.map(f=>`<button data-filter="${f}">${f} <small>${order.filter(i=>matches(i,f)).length}</small></button>`).join('')
function render(filter){
 visible=order.filter(i=>matches(i,filter))
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter))
 $('#grid').innerHTML=visible.map((i,k)=>`<article><button data-open="${i}">${logo(i,k%2)}<strong>${designs[i][0]} ↗</strong>${category(i)} · ${designs[i][1]}</button>${like(i)}</article>`).join('')
 update()
}
render(filters[0])
const step=(i,d)=>sequence[(sequence.indexOf(i)+d+sequence.length)%sequence.length]
let current=-1
function show(html,i=-1){
 current=i
 body.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#close').focus({preventScroll:true})
}
function detail(i){
 let [name,type,idea,font,...colors]=designs[i]
 show(`<div class="tools ${sequence.length===1?"single":""}"><button data-open="${step(i,-1)}" aria-label="Poprzedni">←</button> ${sequence.indexOf(i)+1} / ${sequence.length} <button data-open="${step(i,1)}" aria-label="Następny">→</button>${like(i)}</div>
 <div class="label">${category(i)} · ${type}</div><h2 id="title">${name}</h2><p>${idea}</p><div class="pair">${[false,true].map(dark=>`<button data-zoom aria-label="Powiększ logo – ${dark?"ciemne":"jasne"} tło" aria-pressed="false">${logo(i,dark)}</button>`).join("")}</div><p>Krój do materiałów · ${font}</p>
 <div class="colors">${colors.map(c=>'<span style="border-color:'+c+'">'+c+'</span>').join('')}</div>
 <h3>Na zdjęciu profilowym</h3><div class="profiles">${logo(i,true,true)}${logo(i,false,true)}${logo(i,true,true)}</div>
 <h3>Wizytówka</h3><div class="mock" style="--paper:${colors[2]};--ink:${colors[0]};--light:${colors[1]}">${logo(i)}${logo(i,true)}</div>`,i)
}
function favorites(){
 show('<h2 id="title">Ulubione</h2>'+(fav.size?'<div class="saved-grid">'+[...fav].map(i=>`<article><button data-open="${i}">${logo(i)}${designs[i][0]}</button>${like(i)}</article>`).join('')+'</div>':'<p>Zaznacz sercem projekty, do których chcesz wrócić.</p><a class="cta" href="#inspiracje" id="browse">Zobacz galerię</a>'),-2)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 if(b.hasAttribute('data-zoom')){
  const zoom=b.classList.toggle('zoom')
  b.setAttribute('aria-pressed',zoom)
  b.setAttribute('aria-label',b.getAttribute('aria-label').replace(zoom?'Powiększ':'Pomniejsz',zoom?'Pomniejsz':'Powiększ'))
  b.scrollIntoView({block:'center'})
 }
 if(b.dataset.filter)render(b.dataset.filter)
 if(b.dataset.open!=null){
  if(!dialog.open)sequence=visible
  else if(current===-2)sequence=[...fav]
  detail(+b.dataset.open)
 }
 if(b.dataset.like!=null){
  let i=+b.dataset.like
  if(!fav.delete(i))fav.add(i)
  try{localStorage.setItem('swoj-rytm-dance',JSON.stringify([...fav]))}catch{}
  update()
  if(dialog.open&&current===-2)favorites()
 }
 if(b.id==='saved')favorites()
 if(['browse','close'].includes(b.id))dialog.close()
 let open=b.id==='menu'&&!$('nav').classList.contains('open')
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
})
document.addEventListener('keydown',e=>{
 if(dialog.open&&current>=0&&['ArrowLeft','ArrowRight'].includes(e.key))detail(step(current,e.key==='ArrowRight'?1:-1))
 if(e.key==='Escape'&&$('nav.open'))$('#menu').click()
})
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
