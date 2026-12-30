const $=s=>document.querySelector(s),cfg=window.siteConfig;
const base=cfg.releaseBase||'https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v'+cfg.version+'/';
document.querySelectorAll('.setup,[data-file]').forEach(a=>a.href=base+(a.dataset.file||'YinXiang-'+cfg.version+'-Windows-x64-Setup.exe'));
if(/^https:\/\/pan\.baidu\.com\//.test(cfg.baidu)){
 for(const link of [$('#heroCloud'),$('#cloud')])link.href=cfg.baidu;
 $('#heroCode').textContent='提取码 '+cfg.code;
 $('#cloudnote').textContent='提取码 '+cfg.code;
}
const styles=[['glint','浮光','用半透明玻璃底衬托文字，保留照片原有的色彩。'],['islet','光屿','用细线和虚化外框收住画面，将落款留在边缘。'],['focus','焦点','图中为经典底栏。升级版还可选拾色、胶卷、留白、光谱、邮迹和时标。'],['trail','城迹','将标题放在画面一角，记录旅途中的一个瞬间。'],['cinema','帧语','用上下黑边和短句，给单张照片加上字幕。'],['sign','落款','手写签名、输入姓名，或导入自己的透明标志。']];
let idx=0,raw=false;
function render(){
 const [id,title,desc]=styles[idx];
 $('#shot').onload=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#shot').animate([{opacity:.65,transform:'scale(1.012)'},{opacity:1,transform:'scale(1)'}],{duration:250,easing:'ease-out'})};
 $('#shot').src='assets/'+(raw?'raw':id)+'.webp';$('#shot').alt='紫花向光 · '+(raw?'原图':title);$('#desc').textContent=desc;
 $('#raw').textContent=raw?'返回水印效果':'查看无水印原图';$('#raw').setAttribute('aria-pressed',raw);
 [...$('#tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===idx&&!raw))
}
styles.forEach((item,i)=>{const b=document.createElement('button');b.textContent=item[1];b.onclick=()=>{idx=i;raw=false;render()};$('#tabs').append(b)});$('#raw').onclick=()=>{raw=!raw;render()};render();
const range=$('#range');
function compare(){
 $('#compare').style.setProperty('--pos',range.value+'%');
 range.setAttribute('aria-valuetext','处理前占 '+range.value+'%');
}
range.oninput=compare;compare();
$('.stage').addEventListener('touchstart',e=>{window.startShot=e.touches.length===1?e.touches[0]:null},{passive:true});
$('.stage').addEventListener('touchend',e=>{
 const start=window.startShot,end=e.changedTouches[0];window.startShot=null;
 if(!start||e.touches.length)return;
 const dx=end.clientX-start.clientX;
 if(Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(end.clientY-start.clientY)){
 idx=(idx+styles.length-Math.sign(dx))%styles.length;raw=false;render();
 }
});
$('#tabs').onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();idx=(idx+styles.length+(e.key==='ArrowLeft'?-1:1))%styles.length;
 raw=false;render();$('#tabs').children[idx].focus();
};
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
