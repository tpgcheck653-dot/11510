(function(){
/* Hệ ASE gồm hai thẻ VDGS và PBB; hệ HVAC là trang riêng. Mỗi trang nhúng bằng iframe, nạp khi mở lần đầu. */
const TABS={
 vdgs:{src:'ase/vdgs.html',title:'Bản đồ VDGS và mô hình 3D',hint:'Cần kết nối mạng để tải thư viện 3D. Gõ vị trí như VDGS 12, 2-2 hoặc một đoạn số S/N vào ô tìm kiếm.'},
 pbb:{src:'ase/pbb/index.html',title:'Cầu dẫn hành khách PBB',hint:'Cần kết nối mạng để tải thư viện 3D và phông chữ. Gõ mã như PBB 1L1 vào ô tra cứu, hoặc bấm vào vị trí trên bản vẽ.'}
};
const made={};let cur='';
function show(k){
 if(!TABS[k])k='vdgs';
 const box=document.getElementById('asebox');
 if(!box)return;
 for(const j in TABS){
  if(!made[j]&&j===k){
   const w=document.createElement('div');w.dataset.a=j;
   w.innerHTML='<iframe class="aseframe" src="'+TABS[j].src+'" title="'+TABS[j].title+'" loading="eager" allow="fullscreen"></iframe><p class="hint">'+TABS[j].hint+'</p>';
   box.appendChild(w);made[j]=w;
  }
  if(made[j])made[j].hidden=j!==k;
 }
 document.querySelectorAll('#asetabs .btn').forEach(b=>b.classList.toggle('on',b.dataset.a===k));
 const o=document.getElementById('aseopen');if(o)o.href=TABS[k].src;
 cur=k;
}
let hv=0;
window.aseInit=function(s){
 if(s==='hvac'){const box=document.getElementById('box-hvac');if(box&&!hv){hv=1;box.innerHTML='<iframe class="aseframe" src="hvac/index.html" title="Tra cứu hệ thống HVAC" loading="eager" allow="fullscreen"></iframe><p class="hint">Gõ mã như AHU-201, FCU-111-COR-25, EAF-PIT-C-14 hoặc chọn loại và tầng để xem thông số và vị trí trên bản vẽ.</p>'}return}
 if(!cur)show('vdgs');
};
document.addEventListener('click',e=>{const b=e.target.closest('#asetabs .btn');if(b)show(b.dataset.a)});
})();
