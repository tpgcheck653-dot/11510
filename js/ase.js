(function(){
/* Hệ thống VDGS, PBB và HVAC: mỗi hệ là một trang con nhúng bằng iframe, nạp khi mở lần đầu. */
const TABS={
 vdgs:{src:'ase/vdgs.html',title:'Bản đồ VDGS và mô hình 3D',hint:'Cần kết nối mạng để tải thư viện 3D. Gõ vị trí như VDGS 12, 2-2 hoặc một đoạn số S/N vào ô tìm kiếm.'},
 hvac:{src:'hvac/index.html',title:'Tra cứu hệ thống HVAC',hint:'Gõ mã như AHU-201, FCU-111-COR-25, EAF-PIT-C-14 hoặc chọn loại và tầng để xem thông số và vị trí trên bản vẽ.'},
 pbb:{src:'ase/pbb/index.html',title:'Cầu dẫn hành khách PBB',hint:'Cần kết nối mạng để tải thư viện 3D và phông chữ. Gõ mã như PBB 1L1 vào ô tra cứu, hoặc bấm vào vị trí trên bản vẽ.'}
};
const made={};
window.aseInit=function(k){
 const t=TABS[k],box=document.getElementById('box-'+k);
 if(!t||!box||made[k])return;made[k]=1;
 box.innerHTML='<iframe class="aseframe" src="'+t.src+'" title="'+t.title+'" loading="eager" allow="fullscreen"></iframe><p class="hint">'+t.hint+'</p>';
};
})();
