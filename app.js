const $=s=>document.querySelector(s), dialog=$('dialog'), body=$('#body')
const heart='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21 3 12C-3 5 7 -1 12 6C17 -1 27 5 21 12Z"/></svg>'
$('.heart').innerHTML=heart
const marks=[
 '<path fill-rule="evenodd" d="M75 101C135 108 217 0 170 18C127 35 128 153 240 50C158 173 98 50 169 14C240 -19 155 124 75 101Z"/>',
 '<path d="M110 88C156 -3 262 8 161 84C234 18 153 26 110 88M210 46C164 137 58 126 159 50C86 116 167 108 210 46"/>',
 '<circle cx="158" cy="36" r="7"/><path d="M95 50Q154 78 207 12Q184 47 166 53Q144 68 174 76Q206 84 229 66Q200 98 151 80Q129 80 96 114Q112 90 140 74Q164 56 95 50"/>',
 '<path d="M91 96L142 33H164L113 96ZM122 96L173 33H214L163 96ZM172 96L211 48L196 96Z"/>',
 Array.from({length:5},(_,i)=>'<path d="M160 75C108 13 212 13 160 75Z" transform="rotate('+i*72+' 160 68)" fill="none" stroke="currentColor" stroke-width="1.7"/>').join(''),
 [16,34,58,80,54,30,44,66,33].map((h,i)=>'<rect rx="4" x="'+(108+i*12)+'" y="'+(67-h/2)+'" height="'+h+'" width="8"/>').join(''),
 '<circle cx="146" cy="33" r="11"/><circle cx="170" cy="38" r="9"/><path d="M154 49Q100 30 134 107Q123 60 162 55Q183 56 179 110Q222 27 154 49M148 110Q190 83 143 61Q165 83 148 110"/>',
 '<circle cx="148" cy="57" r="10"/><circle cx="172" cy="62" r="8"/><path d="M188 29C130 -14 58 79 170 108C91 72 133 6 188 29M132 100C190 143 262 50 150 21C229 57 187 123 132 100"/>',
 '<path fill="none" stroke="currentColor" stroke-width="2" d="M95 106Q148 102 132 80C95 14 153 12 159 47l-6 15 6 3-5 5q0 15-14 8M225 106Q172 102 188 80C225 14 167 12 161 47l6 15-6 3 5 5q0 15 14 8"/>',
 Array.from({length:6},(_,k)=>`<path d="M97 86Q133 ${-22+k*11} 160 ${50+k*6}T223 48" stroke="currentColor" stroke-width="2" fill="none"/>`).join(''),
 '<path d="M158 110C63 67 146 -26 158 57Q112 29 158 110M162 22C257 65 174 158 162 75Q208 103 162 22"/>',
 '<path d="M154 18Q101 54 154 112Q140 67 154 18M166 18Q219 76 166 112Q180 63 166 18"/>',
 '<circle cx="160" cy="65" r="49" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M174 31A24 24 0 1 0 187 63A26 26 0 0 1 174 31M112 70h96l-48 5ZM120 80h80l-40 5ZM130 90h60l-30 5ZM142 100h36l-18 4Z"/>',
 '<path d="M160 65C81 -43 80 165 160 65S241 173 160 65Z" fill="none" stroke="currentColor" stroke-width="9" transform="rotate(-23 160 65)"/><circle cx="121" cy="32" r="5"/><circle cx="199" cy="98" r="5"/>',
 [0,1,2,3,4,5,6,7].map(k=>`<circle cx="${104+k*16}" cy="${k<4?47+k*8:79-(k-4)*8}" r="${k%4===3?4:6}" stroke="currentColor" stroke-width="2" fill="${k%4===3?'none':'currentColor'}"/>`).join(''),
 Array.from({length:6},(_,k)=>`<path d="M107 102C${100+k*19} ${-15+k*16} ${127+k*19} ${145-k*16} 213 28" fill="none" stroke="currentColor" stroke-width="2.8"/>`).join(""),
 '<path d="M65 95Q176 0 181 59Q187 91 135 84Q113 71 178 59Q224 48 235 19Q233 56 260 51Q230 59 225 91Q225 57 196 65C88 88 168 86 166 62Q160 40 65 95"/>',
 '<path d="M112 73a48 48 0 0 1 96 0Q181 52 160 68T112 73M112 80Q137 92 160 76T208 80Q188 68 160 86T112 80M125 95Q147 103 164 93T195 91Q166 117 125 95"/>'
]
const placement=['translate(160 90) scale(1.0727) translate(-157.50 -56.27)', 'translate(160 90) scale(1.2600) translate(-160.00 -67.00)', 'translate(160 90) scale(1.0784) translate(-162.00 -63.00)', 'translate(160 90) scale(1.4390) translate(-152.50 -64.50)', 'translate(160 90) scale(1.3702) translate(-160.00 -68.64)', 'translate(160 90) scale(1.3750) translate(-160.00 -67.00)', 'translate(160 90) scale(1.2500) translate(-158.26 -66.00)', 'translate(160 90) scale(1.1785) translate(-160.00 -64.50)', 'translate(160 90) scale(1.3492) translate(-160.00 -65.23)', 'translate(160 90) scale(1.4048) translate(-160.00 -59.37)', 'translate(160 90) scale(1.2500) translate(-160.00 -66.00)', 'translate(160 90) scale(1.1702) translate(-160.00 -65.00)', 'translate(160 90) scale(1.1224) translate(-160.00 -65.00)', 'translate(160 90) scale(1.0389) translate(-160.35 -64.85)', 'translate(160 90) scale(1.4508) translate(-159.00 -63.00)', 'translate(160 90) scale(1.4865) translate(-160.29 -65.00)', 'translate(160 90) scale(0.9077) translate(-162.50 -57.00)', 'translate(160 90) scale(1.3736) translate(-160.00 -65.04)']
function logo(i,dark=false){
 const [name,,, ,a,b]=designs[i]
 return `<svg role="img" aria-label="Symbol – ${name}" viewBox="0 0 320 180" style="background:${dark?a:b};color:${dark?b:a}" fill="currentColor"><g transform="${placement[i]}">${marks[i]}</g></svg>`
}
let fav=new Set()
try{fav=new Set(JSON.parse(localStorage.getItem('luma')||'[]').filter(i=>designs[i]))}catch{}
const like=i=>`<button class="like" data-like="${i}" aria-label="Ulubione – ${designs[i][0]}" aria-pressed="${fav.has(i)}">${heart}</button>`
function update(){
 $('#count').textContent=fav.size
 document.querySelectorAll('[data-like]').forEach(el=>el.setAttribute('aria-pressed',fav.has(+el.dataset.like)))
}
const order=[6,7,8,9,10,11,12,13,14,15,16,17,0,1,2,3,4,5]
const num=i=>String(order.indexOf(i)+1).padStart(2,'0')
let visible=order, sequence=order
const filters=['Wszystkie','Kizomba','Bachata','Uniwersalne']
$('#filters').innerHTML=filters.map(f=>`<button data-filter="${f}">${f} <small>${order.filter(i=>f===filters[0]||category(i)===f).length}</small></button>`).join('')
function render(filter){
 visible=order.filter(i=>filter===filters[0]||category(i)===filter)
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter))
 $('#grid').innerHTML=visible.map((i,k)=>`<article><button data-open="${i}">${logo(i,k%2)}<strong>${num(i)} &nbsp; ${designs[i][0]} ↗</strong>${category(i)} · ${designs[i][1]}</button>${like(i)}</article>`).join('')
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
  try{localStorage.setItem('luma',JSON.stringify([...fav]))}catch{}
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
