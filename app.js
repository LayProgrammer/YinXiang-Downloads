const $=s=>document.querySelector(s),cfg=window.siteConfig;
const base=cfg.releaseBase||'https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v'+cfg.version+'/';
document.querySelectorAll('.setup,[data-file]').forEach(a=>a.href=base+(a.dataset.file||'YinXiang-'+cfg.version+'-Windows-x64-Setup.exe'));
if(/^https:\/\/pan\.baidu\.com\//.test(cfg.baidu)){
 $('#heroCloud').href=$('#cloud').href=cfg.baidu;$('#heroCode').textContent='提取码 '+cfg.code;$('#cloud').textContent='百度网盘下载 ↗';
 $('#cloudnote').textContent=cfg.code?'提取码 '+cfg.code:'打开分享文件夹，选择安装版或免安装版。'
}
const styles=[['glint','浮光','用半透明玻璃底衬托文字，保留照片原有的色彩。'],['islet','光屿','用细线和虚化外框收住画面，将落款留在边缘。'],['focus','焦点','把焦距、光圈等参数排在白色底栏，方便分享拍摄设置。'],['trail','城迹','将标题放在画面一角，记录旅途中的一个瞬间。'],['cinema','帧语','用上下黑边和短句，给单张照片加上字幕。'],['sign','落款','手写签名、输入姓名，或导入自己的透明标志。']];
let idx=0,raw=false;
function render(){
 const [id,title,desc]=styles[idx];$('#shot').src='assets/'+(raw?'raw':id)+'.webp';$('#shot').alt='紫花向光 · '+(raw?'原图':title);$('#desc').textContent=desc;
 $('#raw').textContent=raw?'返回水印效果':'查看无水印原图';$('#raw').setAttribute('aria-pressed',raw);
 [...$('#tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===idx&&!raw))
}
styles.forEach((item,i)=>{const b=document.createElement('button');b.textContent=item[1];b.onclick=()=>{idx=i;raw=false;render()};$('#tabs').append(b)});$('#raw').onclick=()=>{raw=!raw;render()};render();
$('#range').oninput=e=>$('#compare').style.setProperty('--pos',e.target.value+'%');
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
