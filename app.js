const $=s=>document.querySelector(s), dialog=$('dialog'), body=$('#body')
const heart='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21 3 12C-3 5 7 -1 12 6C17 -1 27 5 21 12Z"/></svg>'
$('.heart').innerHTML=heart
$('#placeholder').textContent=brand
const marks=[
 '<path d="M69 127C130 102 241 150 248 105C251 88 219 113 235 123Q252 132 271 112" fill="none" stroke="currentColor" stroke-width="1.4"/>',
 '<path d="M110 88C156 -3 262 8 161 84C234 18 153 26 110 88M210 46C164 137 58 126 159 50C86 116 167 108 210 46"/>',
 '<circle cx="158" cy="36" r="7"/><path d="M95 50Q154 78 207 12Q184 47 166 53Q144 68 174 76Q206 84 229 66Q200 98 151 80Q129 80 96 114Q112 90 140 74Q164 56 95 50"/>',
 '<path d="M62 50H234L220 61H53ZM83 121H249L263 110H97Z"/>',
 Array.from({length:5},(_,i)=>'<path d="M160 75C108 13 212 13 160 75Z" transform="rotate('+i*72+' 160 68)" fill="none" stroke="currentColor" stroke-width="1.7"/>').join(''),
 [16,34,58,80,54,30,44,66,33].map((h,i)=>'<rect rx="4" x="'+(108+i*12)+'" y="'+(67-h/2)+'" height="'+h+'" width="8"/>').join('')
]
function logo(i,dark=false){
 let [,,,font,a,b]=designs[i]
 return `<svg role="img" aria-label="Logo ${brand}" viewBox="0 0 320 180" style="background:${dark?a:b};color:${dark?b:a}" fill="currentColor">${marks[i]}
 <text x="160" y="${[110,139,145,105,145,141][i]}" text-anchor="middle" font-family="${['Display','Sans','Display','Arial','Display','Sans'][i]}" font-size="${[80,20,36,55,26,29][i]}" letter-spacing="${[-4,7,1,-2,6,-1][i]}" font-weight="${i===3?900:400}" font-style="${[0,3].includes(i)?'italic':'normal'}">${[1,3,4].includes(i)?brand.toUpperCase():i===5?brand.toLowerCase():brand}</text></svg>`
}
let fav=new Set()
try{fav=new Set(JSON.parse(localStorage.getItem('luma')||'[]').filter(i=>designs[i]))}catch{}
const like=i=>`<button class="like" data-like="${i}" aria-label="Ulubione – ${designs[i][0]}" aria-pressed="${fav.has(i)}">${heart}</button>`
function update(){
 $('#count').textContent=fav.size
 document.querySelectorAll('[data-like]').forEach(el=>el.setAttribute('aria-pressed',fav.has(+el.dataset.like)))
}
$('#grid').innerHTML=designs.map(([name,type],i)=>`<article><button data-open="${i}">${logo(i,i%2)}<strong>0${i+1} &nbsp; ${name} ↗</strong>${type}</button>${like(i)}</article>`).join('')
update()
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
 show(`<div class="tools"><button data-open="${(i+5)%6}" aria-label="Poprzedni">←</button> 0${i+1} / 06 <button data-open="${(i+1)%6}" aria-label="Następny">→</button>${like(i)}</div>
 <h2 id="title">${name}</h2><p>${idea}</p><div class="pair">${[false,true].map(dark=>`<button data-zoom aria-label="Powiększ logo – ${dark?"ciemne":"jasne"} tło" aria-pressed="false">${logo(i,dark)}</button>`).join("")}</div><p>Typografia · ${font}</p>
 <div class="colors">${colors.map(c=>'<span style="border-color:'+c+'">'+c+'</span>').join('')}</div>
 <h3>Wizytówka</h3><div class="mock" style="--paper:${colors[2]};--ink:${colors[0]};--light:${colors[1]}"><div>LEKCJE TAŃCA<br><br>${brand}<br>────────</div>${logo(i,true)}</div>`,i)
}
const list=()=>[...fav].map(i=>designs[i][0]).join(', ')
function favorites(){
 show('<h2 id="title">Ulubione</h2>'+(fav.size?[...fav].map(i=>`<div class="row"><button data-open="${i}">${designs[i][0]} ↗</button>${like(i)}</div>`).join('')+'<button class="cta" id="copy">Kopiuj listę</button>':'<p>Zaznacz sercem projekty, do których chcesz wrócić.</p><a class="cta" href="#inspiracje" id="browse">Zobacz galerię</a>'),-2)
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 if(b.hasAttribute('data-zoom')){
  const zoom=b.classList.toggle('zoom')
  b.setAttribute('aria-pressed',zoom)
  b.setAttribute('aria-label',b.getAttribute('aria-label').replace(zoom?'Powiększ':'Pomniejsz',zoom?'Pomniejsz':'Powiększ'))
  b.scrollIntoView({block:'center'})
 }
 if(b.dataset.open!=null)detail(+b.dataset.open)
 if(b.dataset.like!=null){
  let i=+b.dataset.like
  if(!fav.delete(i))fav.add(i)
  try{localStorage.setItem('luma',JSON.stringify([...fav]))}catch{}
  update()
  if(dialog.open&&current===-2)favorites()
 }
 if(b.id==='saved')favorites()
 if(['browse','close'].includes(b.id))dialog.close()
 if(b.id==='copy'){
  let s=$('textarea')?.value||list()
  try{await navigator.clipboard.writeText(s);b.textContent='Skopiowano ✓'}catch{prompt('Skopiuj tekst',s)}
 }
 let open=b.id==='menu'&&!$('nav').classList.contains('open')
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
})
document.addEventListener('keydown',e=>{
 if(dialog.open&&current>=0&&['ArrowLeft','ArrowRight'].includes(e.key))detail((current+(e.key==='ArrowRight'?1:5))%6)
 if(e.key==='Escape'&&$('nav.open'))$('#menu').click()
})
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
const {name:designer,email,phone,social}=contact
$('#details').textContent=designer
for(let {name,url} of [{name:email,url:'mailto:'+email},{name:phone,url:'tel:'+phone},...social]){
 if(name){let a=document.createElement('a');a.textContent=name;a.href=url;$('#details').append(' ',a)}
}
$('#compose').onclick=()=>{
 show('<h2 id="title">Twoja wiadomość</h2><textarea aria-label="Treść wiadomości" rows="6"></textarea><button class="cta" id="copy">Kopiuj wiadomość</button>'+(email?' <a id="mail">Otwórz pocztę</a>':''))
 let t=$('textarea')
 t.value='Cześć! Chciałabym zacząć pracę nad logo moich zajęć tanecznych. '+(fav.size?'Podobają mi się te kierunki – '+list()+'. ':'')+'Kiedy możemy porozmawiać?'
 if(email){t.oninput=()=>$('#mail').href='mailto:'+email+'?subject=Logo&body='+encodeURIComponent(t.value);t.oninput()}
}