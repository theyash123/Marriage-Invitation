const $=id=>document.getElementById(id),put=(id,s)=>$(id).textContent=s||'',main=document.querySelector('main'),music=$('music'),gate=$('gate')
const v={bride:'Muskan',groom:'Sanchit',parents:'Mrs. Mamta Rani & Mr. Satish Kumar',family:'Son of Mrs. Reeta Rani & Mr. Rakesh Kumar',day:'2027-01-18',venue:'Golcha Palace, Begu Road, Sirsa, Haryana',functions:'Mehendi|2027-01-17\nLadies Sangeet|2027-01-17\nHaldi|2027-01-18\nWedding|2027-01-18'},bride=v.bride||'The Bride',groom=v.groom||'The Groom',pair=bride+' & '+groom
function finish(){gate.style.opacity=0;main.inert=false;document.body.style.overflow='';setTimeout(()=>gate.hidden=true,660)}

gate.onclick=()=>{
if(gate.className)return finish()
gate.className='playing';music.play().catch(()=>put('sound','▷'))
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish()
setTimeout(finish,940)}
$('sound').onclick=()=>music.paused?music.play():music.pause()
music.onplay=()=>put('sound','Ⅱ');music.onpause=()=>put('sound','♫')
new IntersectionObserver(entries=>{if(entries[0].isIntersecting)$('scroll').className='show'}).observe($('scroll'))
for(let i=0;i<17;i++){let p=document.createElement('em');p.style.cssText='left:'+(Math.random()*89+3)+'%;animation-delay:-'+Math.random()*10+'s;animation-duration:'+(7+Math.random()*8)+'s';main.append(p)}
let amp=document.createElement('span');amp.textContent='&';$('names').append(bride,amp,groom)
for(let id of ['both','sign'])put(id,pair)
if(v.bride&&v.groom)put('seal',v.bride[0]+' & '+v.groom[0])
put('parents',v.parents);put('family',v.family)
const time=d=>new Date(d+'T00:00:00+05:30'),fmt=d=>d&&!isNaN(time(d))?time(d).toLocaleString('en-IN',{dateStyle:'full',timeZone:'Asia/Kolkata'}):'Date to be announced'
function cal(d,title,venue){
let stamp=x=>x.toISOString().slice(0,10).replaceAll('-',''),start=new Date(d+'T00:00:00Z')
window.open('https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:title,location:venue||'',dates:stamp(start)+'/'+stamp(new Date(+start+86400000))}),'_blank','noopener')}
put('when',fmt(v.day));$('calendar').hidden=!v.day;$('calendar').onclick=()=>cal(v.day,pair,v.venue)
function tick(){let t=Math.floor((time(v.day)-Date.now())/1000);put('count',t>0?Math.floor(t/86400)+'d · '+Math.floor(t/3600%24)+'h · '+Math.floor(t/60%60)+'m · '+t%60+'s':'')}
if(v.day){tick();setInterval(tick,1000)}
let pull=$('pull'),y
function reveal(){pull.hidden=true;$('reveal').hidden=false;$('reveal').animate([{opacity:0},{opacity:1}],650)}
pull.onclick=reveal;pull.onpointerdown=e=>{y=e.clientY;pull.setPointerCapture(e.pointerId)}
pull.onpointermove=e=>{if(y!=null){let d=Math.max(0,e.clientY-y);pull.firstChild.style.transform='translateY('+d+'px)';if(d>55)reveal()}}
pull.onlostpointercapture=()=>y=null
let n=0,pics=[2,4,3,1]
function move(d){n=(n+d+pics.length)%pics.length;$('full').src=$('photo').src=pics[n]+'.webp';document.querySelectorAll('.number').forEach(s=>s.textContent=' '+(n+1)+' / '+pics.length+' ')}
for(let id of ['nav','controls'])$(id).innerHTML='<button aria-label="Previous photo" onclick="move(-1)">‹</button><span class=number></span><button aria-label="Next photo" onclick="move(1)">›</button>'
move(0);$('photo').onclick=()=>$('zoom').showModal();$('photo').onkeydown=e=>{if(e.key==='Enter')$('zoom').showModal()}
$('zoom').onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}
function swipe(el,cb){let x;el.ontouchstart=e=>x=e.touches[0].clientX;el.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>48)cb(Math.sign(d))}}
swipe($('photo'),move);swipe($('full'),move)
let defaults=['Haldi','Mehendi','Sangeet','Wedding','Reception'],events=(v.functions||defaults.join('\n')).split('\n').filter(s=>s.trim()).map(s=>s.split('|').map(x=>x.trim())),leaf=$('leaf'),book=$('book'),page=0
const maps=s=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s)
function add(el,tag,text,fn){let item=document.createElement(tag);item.textContent=text;if(fn)item.onclick=fn;el.append(item);return item}
events.forEach(([name,date],i)=>add(add(book,'button',name,()=>show(i)),'small',date.slice(-2)+' Jan'))
function show(i){
page=i;book.hidden=i>=0;leaf.hidden=i<0;if(i<0)return
let [name,date,location]=events[i],idx=defaults.findIndex(d=>name.toLowerCase().includes(d.toLowerCase()))
if(idx===3&&!date)date=v.day
if(idx===3)location=location||v.venue
leaf.replaceChildren();add(leaf,'small','Event '+(i+1)+' / '+events.length)
add(leaf,'img','').src=idx>=0?'event'+idx+'.webp':'cover.webp'
add(leaf,'h2',name);add(leaf,'p',fmt(date));if(location){add(leaf,'p',location);let a=add(leaf,'a','Directions ↗');a.href=maps(location);a.target='_blank'}
if(date&&!isNaN(time(date)))add(leaf,'button','Add to calendar',()=>cal(date,name+' • '+pair,location))
leaf.append(document.createElement('hr'));if(i)add(leaf,'button','‹ Prev',()=>show(i-1));add(leaf,'button','Close',()=>show(-1));if(i<events.length-1)add(leaf,'button','Next ›',()=>show(i+1))
leaf.style.animation='none';void leaf.offsetWidth;leaf.style.animation='turn .48s ease-out'}
swipe(leaf,d=>show(Math.min(events.length-1,page+d)))
put('place',v.venue||'Venue to be announced');$('map').hidden=!v.venue;$('map').href=maps(v.venue)
$('rsvp').hidden=!v.phone;$('rsvp').href='https://wa.me/'+(v.phone||'').replace(/\D/g,'')+'?text='+encodeURIComponent('I would like to RSVP for '+pair+'. Guest count: ')
