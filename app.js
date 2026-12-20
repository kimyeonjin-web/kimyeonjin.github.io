'use strict';
const $ = s => document.querySelector(s);
const two = n => String(n).padStart(2, '0');
const wrap = n => (n % works.length + works.length) % works.length;
const imagePath = file => 'assets/images/' + file;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const home = $('#home'), track = $('#track'), viewer = $('dialog');
const slides = new Map();
let position = 0, target = 0, selected = -1, frame = 0, unit = 1;
let lastFocus, lastRoute = '', wheelTime = -Infinity, wheelTotal = 0, wheelLock = false;
const options = works.map((w, i) => {
  const button = document.createElement('button');
  button.textContent = two(i+1) + '. ' + w.name;
  button.onclick = () => {
    if (wrap(target) === i) { location.hash = w.id; return; }
    let delta = i - wrap(target);
    if (Math.abs(delta) > works.length / 2) delta -= Math.sign(delta) * works.length;
    move(delta);
  };
  $('#list').append(button);
  return button;
});

function showCaption(i) {
  if (selected === i) return;
  selected = i;
  const work = works[i];
  options.forEach((b,j) => {
    if (j === i) b.setAttribute('aria-current','true');
    else b.removeAttribute('aria-current');
  });
  $('#project-link').textContent = work.name + ' - 2026';
  $('#project-link').href = '#' + work.id;
  $('#discipline').textContent = work.label;
  $('#number').textContent = two(i+1);
}

// 원본 크기가 다른 포스터와 펼침면 사이에 일정한 간격을 둡니다.
function interval(k) {
  return (works[wrap(k)].size[1] + works[wrap(k+1)].size[1])/2 + 25;
}
function createSlide(k) {
  const work = works[wrap(k)], slide = document.createElement('button');
  slide.className = 'slide';
  const img = new Image();
  img.alt = work.name;
  img.draggable = false;
  img.src = imagePath(work.thumbnail);
  slide.append(img);
  // 메인 시안의 맨 아래 프리뷰는 앨범 내지입니다. 스크롤할 때 실제 다음 작품으로 전환합니다.
  if (work.id === 'type') {
    const alt = new Image();
    alt.className='alternate';
    alt.alt='';
    alt.src=imagePath('thumb-album-2.jpeg');
    slide.append(alt);
  }
  slide.onclick = () => {
    if (performance.now() < suppressClick) return;
    if (work.id === 'type' && k-position>1.75) { move(-1); return; }
    if (k === target && Math.abs(position-k)<.2) location.hash = work.id;
    else move(k-target);
  };
  track.append(slide);
  slides.set(k,slide);
  return slide;
}
function draw() {
  const nearest = Math.round(position), base = Math.floor(position);
  showCaption(wrap(nearest));
  for (const [k,node] of slides) {
    if (Math.abs(k-nearest)>3) { node.remove(); slides.delete(k); }
  }
  let y = -(position-base)*interval(base);
  for (let k = base-1; k >= nearest-3; k--) y -= interval(k);
  for (let k = nearest-3; k <= nearest+3; k++) {
    const el = slides.get(k) || createSlide(k);
    const work = works[wrap(k)], d = Math.abs(position-k);
    const t = Math.min(1,d), fade = t*t*(3-2*t);
    const opacity = 1 - .64*fade - .16*Math.min(1,Math.max(0,d-1));
    if (work.id === 'type') {
      const mix = Math.min(1,Math.max(0,(k-position-1.55)*2.6));
      el.lastElementChild.style.opacity = mix;
      el.firstElementChild.style.opacity = 1-mix;
    }
    el.style.width = work.size[0]*unit+'px';
    el.style.height = work.size[1]*unit+'px';
    el.style.transform = 'translate(-50%,-50%) translateY('+ y*unit +'px)';
    el.style.opacity = opacity * Math.min(1, Math.max(0, 3-d));
    el.style.setProperty('--grain', .43*fade);
    el.style.pointerEvents = d>2.49 ? 'none':'auto';
    el.classList.toggle('current',nearest===k);
    el.tabIndex = nearest===k ? 0 : -1;
    el.setAttribute('aria-hidden',nearest!==k ? 'true':'false');
    y += interval(k);
  }
}
function measure() {
  if (home.hidden) return;
  unit = $('#reel').getBoundingClientRect().width / 420;
  draw();
}
function move(delta, instant=false) {
  const focusOnSlide = track.contains(document.activeElement);
  target += delta;
  cancelAnimationFrame(frame);
  const start = position, time = performance.now();
  const duration = instant || reduced.matches ? 0 : 420;
  function animate(now) {
    const t = duration ? Math.min(1,Math.max(0,(now-time)/duration)) : 1;
    position = start+(target-start)*(1-Math.pow(1-t,3));
    draw();
    if (t<1) frame=requestAnimationFrame(animate);
    else if (focusOnSlide && !home.hidden) slides.get(target).focus({preventScroll:true});
  }
  animate(time);
}
window.addEventListener('resize',measure);
new ResizeObserver(measure).observe($('#reel'));
$('.prev').onclick=()=>move(-1);
$('.next').onclick=()=>move(1);
$('#index').onclick=()=>{ move(-wrap(target)); options[0].focus({preventScroll:true}); };
$('.wordmark').onclick=e=>{ e.preventDefault(); move(-wrap(target)); };
home.addEventListener('wheel',e=>{
  if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX)>Math.abs(e.deltaY)) return;
  e.preventDefault();
  const now=performance.now();
  if (now-wheelTime>145) {wheelTotal=0;wheelLock=false;}
  wheelTime=now;
  if (wheelLock) return;
  wheelTotal+=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?window.innerHeight:1);
  if (Math.abs(wheelTotal)>=22) {move(Math.sign(wheelTotal));wheelLock=true;}
},{passive:false});
let touch=null, suppressClick=0;
home.addEventListener('touchstart',e=>{
  if (e.touches.length !== 1 && touch?.drag) move(0);
  touch = e.touches.length===1 ? {x:e.touches[0].clientX,y:e.touches[0].clientY,origin:target} : null;
},{passive:true});
home.addEventListener('touchmove',e=>{
  if (!touch || e.touches.length!==1) return;
  const dy = touch.y-e.touches[0].clientY;
  if (Math.abs(dy)<6 || Math.abs(dy)<Math.abs(e.touches[0].clientX-touch.x)) return;
  touch.drag=true;
  cancelAnimationFrame(frame);
  position=touch.origin+Math.max(-1,Math.min(1,dy/Math.max(85,210*unit)));
  draw();
},{passive:true});
function endTouch(e) {
  if (touch?.drag) {
    suppressClick=performance.now()+300;
    const dy=touch.y-e.changedTouches[0].clientY;
    move(e.type==='touchend' && Math.abs(dy)>24 ? Math.sign(dy) : 0);
  }
  touch=null;
}
home.addEventListener('touchend',endTouch);
home.addEventListener('touchcancel',endTouch);

// 상세 화면과 이미지 확대 보기
function button(text,fn) {
  const node = document.createElement('button');
  node.textContent=text;
  node.onclick=fn;
  return node;
}
function paragraphs(box,lines) {
  box.replaceChildren(...lines.map(text=>{
    const p=document.createElement('p');
    p.textContent=text;
    return p;
  }));
}
let album=[], imageIndex=0;
function displayImage(i) {
  imageIndex=(i+album.length)%album.length;
  const [file,,alt]=album[imageIndex];
  $('.viewer img').src=imagePath(file);
  $('.viewer img').alt=alt;
  $('.back').hidden=$('.forward').hidden=album.length===1;
  $('.viewer').classList.remove('zoomed');
  $('#zoom').textContent='Zoom +';
  $('.viewer').scrollTo(0,0);
}
function zoom() {
  const enlarged=$('.viewer').classList.toggle('zoomed');
  $('#zoom').textContent=enlarged?'Zoom −':'Zoom +';
  const box=$('.viewer');
  box.scrollTo((box.scrollWidth-box.clientWidth)/2,(box.scrollHeight-box.clientHeight)/2);
}
$('#zoom').onclick=$('.viewer img').onclick=zoom;
$('.dismiss').onclick=()=>viewer.close();
$('.back').onclick=()=>displayImage(imageIndex-1);
$('.forward').onclick=()=>displayImage(imageIndex+1);
function openImage(i) { displayImage(i); viewer.showModal(); }
function gallery(container,images) {
  album=images;
  container.replaceChildren(...images.map(([file,,alt],i)=>{
    const item=button('',()=>openImage(i));
    item.className='art';
    const img=new Image();
    img.src=imagePath(file);
    img.alt=alt;
    item.append(img);
    return item;
  }));
}
function project(w) {
  $('#project').className='page '+w.id;
  const title=$('#title-art');
  title.alt='PROJECT ['+(w.title||w.name)+']';
  title.src='assets/type/'+w.id+'.svg';
  title.style.width=(w.headingWidth/840*100)+'%';
  paragraphs($('#credit'),(w.credits||[]).map(pair=>pair.join('\n')));
  paragraphs($('#copy'),w.text);
  gallery($('.gallery'),w.images);
  $('#chapters').replaceChildren(
    Object.assign(document.createElement('span'), {textContent:'01. Concept'}),
    ...w.images.map((img,i)=>button(two(i+2)+'. '+img[1],()=>openImage(i)))
  );
}
// 작품 목록과 같은 데이터를 사용해 연도별 아카이브를 만듭니다.
function renderArchive() {
  const list = $('#archive-list');
  if (list.childElementCount) return;
  works.forEach((work,i) => {
    const link = document.createElement('a');
    link.href = '#' + work.id;
    const img = new Image();
    img.src = imagePath(work.images[0][0]);
    img.alt = '';
    const heading = document.createElement('h2');
    heading.textContent = two(i+1) + '. ' + work.archiveTitle;
    const category = document.createElement('span');
    category.textContent = work.label;
    const description = document.createElement('p');
    description.textContent = work.summary;
    link.append(img,heading,category,description);
    list.append(link);
  });
}
if ('scrollRestoration' in history) history.scrollRestoration='manual';
function route() {
  const id=location.hash.slice(1);
  const i=works.findIndex(w=>w.id===id);
  const screen=i>=0?'project':['about','playground','contact','archive'].includes(id)?id:'home';
  if (viewer.open) viewer.close();
  if (lastRoute==='home') lastFocus=document.activeElement;
  document.querySelectorAll('main > section').forEach(s=>s.hidden=s.id!==screen);
  document.title=(i>=0?works[i].name:screen==='home'?'Visual Design Portfolio':screen==='archive'?'2026 Archive':screen[0].toUpperCase()+screen.slice(1))+' — Yeonjin Kim';
  if (i>=0) {
    move(i-wrap(target),true);
    project(works[i]);
  }
  if (screen==='archive') renderArchive();
  if (screen==='playground') gallery($('.grid'),works.flatMap(w=>w.images));
  window.scrollTo(0,0);
  if (screen==='home') {
    measure();
    if (lastRoute) (lastFocus?.isConnected && home.contains(lastFocus)?lastFocus:slides.get(target)).focus({preventScroll:true});
  } else {
    $('#'+screen+' .close').focus({preventScroll:true});
  }
  lastRoute=screen;
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{
  if (e.altKey||e.ctrlKey||e.metaKey||e.isComposing) return;
  if (viewer.open) {
    if (e.key==='ArrowLeft') displayImage(imageIndex-1);
    if (e.key==='ArrowRight') displayImage(imageIndex+1);
    return;
  }
  if (home.hidden) { if (e.key==='Escape') location.hash='home'; return; }
  if (['ArrowDown','ArrowRight','PageDown','ArrowUp','ArrowLeft','PageUp'].includes(e.key)) {
    e.preventDefault();
    move(['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:-1);
  } else if (e.key==='Enter' && document.activeElement===document.body) location.hash=works[wrap(target)].id;
});

// 정적 호스팅용 메일 초안. 폼 입력값은 서버에 저장하지 않습니다.
document.querySelectorAll('.email').forEach(a=>{
  a.textContent=email;
  if (!a.hasAttribute('href')) a.href='mailto:'+email;
});
$('#copy-email').onclick=async()=>{
  try {
    await navigator.clipboard.writeText(email);
    $('#copy-email').textContent='Copied';
    setTimeout(()=>$('#copy-email').textContent='Copy',1800);
  } catch {
    const range=document.createRange();
    range.selectNodeContents($('.address .email'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('#status').textContent='The address is selected. Copy it into your email app.';
  }
};
$('form').onsubmit=e=>{
  e.preventDefault();
  const subject=$('#subject').value.trim(), body=$('#message').value.trim();
  if (!subject||!body) {$('#status').textContent='Please enter a subject and a message.'; return;}
  $('#status').textContent='If no email app opens, copy the address and send the message from your inbox.';
  location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
route();
