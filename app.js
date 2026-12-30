'use strict';
const $ = selector => document.querySelector(selector);
const config = window.siteConfig || {};
const base = config.releaseBase || 'https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v1.7.11-update/';
document.querySelectorAll('.setup,[data-file]').forEach(link => {
  link.href = base + (link.dataset.file || 'YinXiang-1.7.11-Windows-x64-Setup.exe');
});
if (/^https:\/\/pan\.baidu\.com\//.test(config.baidu)) {
  $('#cloud').href = $('#heroCloud').href = config.baidu;
}
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function flash(el) {
  if (!calm.matches && el.animate) el.animate([{opacity:.72},{opacity:1}], {duration:240,easing:'ease-out'});
}
function select(group, index) {
  [...group.children].forEach((b,i) => b.setAttribute('aria-pressed',String(index===i)));
}
function bind(group, change) {
  [...group.children].forEach((b,i) => b.onclick = () => change(i));
  group.addEventListener('keydown',e => {
    const n = [...group.children].indexOf(e.target), count=group.children.length;
    const dest = {ArrowLeft:(n+count-1)%count,ArrowRight:(n+1)%count,Home:0,End:count-1}[e.key];
    if (dest===undefined) return;
    e.preventDefault();change(dest);group.children[dest].focus();
  });
}
function swipe(el,step) {
  let p;
  el.addEventListener('touchstart',e => p=e.touches.length===1 ? e.touches[0] : null,{passive:true});
  el.addEventListener('touchend',e => {
    const t=e.changedTouches[0], start=p;p=null;
    if (!start || e.touches.length) return;
    const dx=t.clientX-start.clientX;
    if (Math.abs(dx)>40 && Math.abs(dx)>1.4*Math.abs(t.clientY-start.clientY)) step(-Math.sign(dx));
  },{passive:true});
}
const looks=['palette','film','museum','spectrum','post','clock'];
let look=0;
function changeLook(i) {
  look=(i+looks.length)%looks.length;
  select($('#editions'),look);
  const title=$('#editions').children[look].textContent;
  $('#current').textContent=title+'  ·  0'+(look+1)+' / 06';
  for (const img of [$('#strip'),$('#bigStrip')]) {
    img.alt=title+'底栏';
    img.onload=()=>flash(img);
    img.src='assets/focus-'+looks[look]+'.webp';
  }
}
bind($('#editions'),changeLook);
const dialog=$('#lightbox');
$('#zoom').onclick=()=>{changeLook(look);dialog.showModal()};
$('#previous').onclick=()=>changeLook(look-1);
$('#next').onclick=()=>changeLook(look+1);
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')changeLook(look-1);if(e.key==='ArrowRight')changeLook(look+1)};
for (const element of [$('#zoom'),$('.fullPhoto')]) swipe(element, n=>changeLook(look+n));
const styles=[
  ['glint','半透明玻璃衬底让文字更清楚。浮光提供四种玻璃效果。'],
  ['islet','虚化外框沿用照片本身的色彩，细线与落款留在边缘。'],
  ['focus','经典底栏突出镜头参数。回到页首，还能试用拾色、胶卷等六种新底栏。'],
  ['trail','把地点和标题放在画面一角，记录旅途中的一站。'],
  ['cinema','用上下黑边和一行字幕，给照片加上电影画幅的感觉。'],
  ['sign','手写签名、输入姓名或导入透明 PNG 标志，在预览上拖到合适的位置。']
];
let idx=0,raw=false;
function render(i,original=false) {
  idx=(i+styles.length)%styles.length;raw=original;
  const [id,desc]=styles[idx];
  const title=raw?'原图':$('#tabs').children[idx].textContent;
  $('#shot').onload=()=>flash($('#shot'));
  $('#shot').src='assets/'+(raw?'raw':id)+'.webp';
  $('#shot').alt='紫花向光 · '+title;
  $('#desc').textContent=raw?'当前显示原图。可返回水印效果，或选择其他样式。':desc;
  $('#raw').textContent=raw?'返回水印效果':'查看无水印原图';
  $('#raw').setAttribute('aria-pressed',String(raw));
  select($('#tabs'),raw?-1:idx);
}
bind($('#tabs'),render);
$('#raw').onclick=()=>render(idx,!raw);
swipe($('.stage'),n=>render(idx+n));
const range=$('#range');
function compare() {
  $('#compare').style.setProperty('--pos',range.value+'%');
  range.setAttribute('aria-valuetext','处理前占 '+range.value+'%');
}
range.oninput=compare;compare();
let frame;
function play(i) {
  select($('#rhythm'),i);
  cancelAnimationFrame(frame);
  const start=performance.now(), title=$('#motionTitle'), track=$('#track i');
  function tick(now) {
    const t=Math.min(1,Math.max(0,(now-start)/2100));
    const x=i===0?t*t*t*(10+t*(6*t-15)):1-(1-t)**3;
    title.style.opacity=.12+.88*x;
    title.style.transform='translateX('+(calm.matches?0:55*(1-x))+'px)';
    track.style.transform='scaleX('+x+')';
    if(t<1) frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
bind($('#rhythm'),play);
let notice;
document.querySelectorAll('[data-copy]').forEach(button => button.onclick=async()=>{
  const value=button.dataset.copy;
  try {await navigator.clipboard.writeText(value);$('#toast').textContent='已复制 '+value;}
  catch {$('#toast').textContent='请手动复制 '+value;}
  clearTimeout(notice);
  notice=setTimeout(()=>$('#toast').textContent='',2300);
});
function menu(open) {
  $('#links').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu').textContent=open?'×':'☰';
}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
