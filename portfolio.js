const $ = s=>document.querySelector(s)
const icons={
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',
moon:'<path d="M21 13a9 9 0 1 1-10-10 7.1 7.1 0 0 0 10 10Z"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
mail:'<rect width="20" height="15" x="2" y="4.5" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
close:'<path d="m5 5 14 14M5 19 19 5"/>',
plus:'<path d="M4 12h16M12 4v16"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
linkedin:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.3 1.5h17.4a1.8 1.8 0 0 1 1.8 1.8v17.4a1.8 1.8 0 0 1-1.8 1.8H3.3a1.8 1.8 0 0 1-1.8-1.8V3.3a1.8 1.8 0 0 1 1.8-1.8ZM5 9h3v10H5Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9h3v1.35c.6-.97 1.55-1.63 3.08-1.63 3 0 3.61 1.99 3.61 4.58V19h-3.1v-5.06c0-1.22-.03-2.78-1.69-2.78-1.69 0-1.8 1.32-1.8 2.7V19H10Z"/>',
github:'<path fill="currentColor" stroke="none" d="M12 .9a11.3 11.3 0 0 0-3.57 22.02c.57.1.77-.24.77-.54v-2.1c-3.14.68-3.81-1.34-3.81-1.34-.51-1.31-1.25-1.66-1.25-1.66-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.17 1.73 1.17 1 1.73 2.64 1.23 3.28.94.1-.73.4-1.23.72-1.51-2.5-.28-5.14-1.25-5.14-5.59 0-1.23.44-2.24 1.17-3.03-.12-.29-.5-1.44.11-2.99 0 0 .95-.3 3.11 1.16a10.83 10.83 0 0 1 5.67 0c2.16-1.46 3.1-1.16 3.1-1.16.62 1.55.23 2.7.11 2.99a4.36 4.36 0 0 1 1.17 3.03c0 4.35-2.64 5.3-5.16 5.58.41.35.77 1.04.77 2.1v3.1c0 .3.21.65.78.54A11.3 11.3 0 0 0 12 .9Z"/>'
}
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+icons[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const theme=$('#theme'),root=document.documentElement
function updateTheme(){
 const light=root.dataset.theme==='light'
 theme.children[0].innerHTML=icon(light?'moon':'sun')
 theme.setAttribute('aria-label',light?'Use dark theme':'Use light theme')
 $('meta[name=theme-color]').content=light?'#f8fbff':'#06111f'
}
updateTheme()
theme.onclick=()=>{
 root.dataset.theme=root.dataset.theme==='light'?'dark':'light'
 try{localStorage.setItem('usman-theme',root.dataset.theme)}catch{}
 updateTheme();drawWave(last)
}
const toggle=$('#menu'),menu=$('#links')
function setMenu(open){
 menu.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')
 toggle.children[0].innerHTML=icon(open?'close':'menu')
}
toggle.onclick=()=>setMenu(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(menu.classList.contains("open")&&!e.composedPath().includes(toggle))setMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);toggle.focus()}})
const links=Array.from(menu.querySelectorAll('a'))
function nav(){
 let current=''
 document.querySelectorAll('main>section').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.34) current='#'+s.id})
 links.forEach(a=>{if(a.hash===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
window.addEventListener('scroll',nav,{passive:true});nav()
const email='usman.akbar.isb@gmail.com'
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(email);$('#feedback').textContent='Email copied.'}catch{const selection=getSelection(),range=document.createRange();range.selectNodeContents($('.email a'));selection.removeAllRanges();selection.addRange(range);$('#feedback').textContent='Email selected. Copy it to your clipboard.'}
}
$('#form').onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(e.target)
 const name=f.get('person').trim(),message=f.get('note').trim()
 if(!name||!message){$('#draft').textContent='Please enter your name and message.';return}
 const subject='Portfolio inquiry from '+name
 const body=message+'\n\n'+name+'\n'+f.get('email')
 $('#subject').textContent=subject
 $('#message').textContent=body
 $('#launch').href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 $('#draft').textContent='Draft ready. Review it below before sending.'
 $('#review').hidden=false
 $('#launch').focus({preventScroll:true})
 $('#review').scrollIntoView({block:'nearest'})
}
$('#form').oninput=()=>{
 $('#review').hidden=true
 $('#draft').textContent='Review the draft here before opening your email app.'
}
$('#copydraft').onclick=async()=>{
 const form=$('#form'), f=new FormData(form)
 if(!form.reportValidity())return
 const body=f.get('note').trim()
 if(!body||!f.get('person').trim()){$('#draft').textContent='Please enter your name and message.';return}
 try{await navigator.clipboard.writeText(body+'\n\n'+f.get('person').trim()+'\n'+f.get('email'));$('#draft').textContent='Message and contact details copied.'}
 catch{$('textarea').select();$('#draft').textContent='Message selected. Use Copy to save it.'}
}
$('#year').textContent=new Date().getFullYear()
const wave=$('#waves'),ctx=wave.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let w,h,last=0,frame=0,visible=true
function size(){
 const scale=Math.min(devicePixelRatio,1.75)
 w=wave.clientWidth;h=wave.clientHeight
 wave.width=w*scale;wave.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);drawWave(last)
}
function drawWave(time){
 const t=time*.00034,mobile=w<736,light=root.dataset.theme==='light'
 ctx.clearRect(0,0,w,h)
 const stride=mobile?6:8,rows=mobile?20:29
 for(let x=mobile?0:w*.275;x<=w+stride;x+=stride){
 const u=x/w,p=(u-.6)*10,fade=mobile?1:Math.min(1,Math.max(0,(u-.275)*3.7))
 const mid=mobile?.5+.11*Math.sin(u*6+t):.695-.27*Math.sin(p+.42*Math.sin(t))-.13*Math.sin(p*1.75+.4*t)*Math.sin(t*.45)-.28*u+.18
 for(let j=0;j<rows;j++){
 const v=j/(rows-1),a=v-.5
 const y=h*(mid+a*(.33+.21*Math.cos(p*1.5+t*.8))+.12*Math.sin(p+v*4.8+t*.53)+.055*Math.cos(v*4+p*2+t))
 const z=Math.sin(v*3.14159),glow=.5+.5*Math.sin(14*u-t*2+v*4)
 ctx.fillStyle=light?'#008771':'#38e4c2'
 ctx.globalAlpha=fade*z*(.19+.51*glow)*(light?.85:1)
 ctx.beginPath();ctx.arc(x,y,.68+.85*glow,0,6.29);ctx.fill()
 }}
 ctx.globalAlpha=1
}
function animate(time){if(time-last>38){last=time;drawWave(time)}frame=requestAnimationFrame(animate)}
function playback(){cancelAnimationFrame(frame);if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(animate);else drawWave(0)}
new ResizeObserver(size).observe(wave)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playback()}).observe(wave)
document.addEventListener('visibilitychange',playback);motion.addEventListener('change',playback);size();playback()
if(!motion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){observer.unobserve(e.target);e.target.animate([{opacity:.25,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,easing:'ease-out'})}
 }),{threshold:.05})
 document.querySelectorAll('.project,.positions article,.about>div,form').forEach(el=>observer.observe(el))
}

// Preserve bookmarks from the previous GitHub Pages portfolio.
function followLegacySection() {
  const destination = {'#portfolio':'#projects', '#qualification':'#education', '#header':'#home'}[location.hash]
  if (destination) {
    history.replaceState(history.state, '', destination)
    document.querySelector(destination)?.scrollIntoView({behavior:'instant'})
  }
}
window.addEventListener('hashchange', followLegacySection)
followLegacySection()
