// Add your links here, then they appear automatically in Contact
const LINKS={github:"",linkedin:""};
// Optional: set a permanent photo, e.g. PHOTO="photo.jpg" or a data URL
const PHOTO="";

document.getElementById('yr').textContent=new Date().getFullYear();
setTimeout(()=>document.body.classList.add('go'),900);

const soc=document.getElementById('soc');
[["github","GitHub"],["linkedin","LinkedIn"]].forEach(([k,n])=>{if(LINKS[k]){const a=document.createElement('a');a.className='btn';a.href=LINKS[k];a.target='_blank';a.rel='noopener';a.textContent=n;soc.appendChild(a)}});

// nav
const menu=document.getElementById('menu'),ul=document.getElementById('links');
menu.onclick=()=>{const o=ul.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
ul.addEventListener('click',()=>{ul.classList.remove('open');menu.setAttribute('aria-expanded',false)});

// typing
const roles=["MCA Student","Full-stack developer","Machine learning explorer"];
const t=document.getElementById('typed');let ri=0,ci=0,del=false;
(function tick(){const w=roles[ri];t.textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(tick,1500)}
 if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
 ci+=del?-1:1;setTimeout(tick,del?40:85)})();

// photo
const img=document.getElementById('pimg'),ph=document.getElementById('ph');
function show(src){img.src=src;img.style.display='block';ph.style.display='none'}
if(PHOTO)show(PHOTO);else{try{const s=localStorage.getItem('grk-photo');if(s)show(s)}catch(e){}}
document.getElementById('file').onchange=e=>{const f=e.target.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{show(r.result);try{localStorage.setItem('grk-photo',r.result)}catch(e){}};r.readAsDataURL(f)};

// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

// card glow + tilt
document.querySelectorAll('.card').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
  c.style.transform=`perspective(800px) rotateY(${(x/r.width-.5)*8}deg) rotateX(${-(y/r.height-.5)*8}deg)`});
 c.addEventListener('pointerleave',()=>c.style.transform='')});

// cursor glow
const g=document.getElementById('glow');
addEventListener('pointermove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});

// starfield
const cv=document.getElementById('stars'),x=cv.getContext('2d');let W,H,S=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;S=Array.from({length:Math.min(140,W/8)},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*1.6+.3,v:Math.random()*.25+.05}))}
size();addEventListener('resize',size);
(function draw(){x.clearRect(0,0,W,H);
 for(const s of S){s.y-=s.v*s.z;if(s.y<0){s.y=H;s.x=Math.random()*W}
  x.fillStyle=`rgba(236,232,223,${.25+s.z*.3})`;x.beginPath();x.arc(s.x,s.y,s.z*.8,0,6.3);x.fill()}
 requestAnimationFrame(draw)})();
