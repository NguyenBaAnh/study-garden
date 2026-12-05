(() => {
  'use strict';
  const VERSION = '3.6.0';
  const button = document.getElementById('garden-update');
  const banner = document.getElementById('garden-update-banner');
  const message = document.getElementById('garden-update-message');
  const now = document.getElementById('garden-update-now');
  const later = document.getElementById('garden-update-later');
  let available = '', dismissed = '', checking = false;
  const newer = (a,b) => { const x=a.split('.').map(Number), y=b.split('.').map(Number); for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i]}return false; };
  const base = new URL('./', location.href);
  function show(text, update) { message.textContent=text; now.hidden=!update; banner.hidden=false; }
  async function check(manual=false) {
    if(checking)return; checking=true;
    try {
      const url = new URL('version.json',base); url.searchParams.set('_',Date.now());
      const response=await fetch(url,{cache:'no-store'});
      if(!response.ok)throw Error('HTTP '+response.status);
      const info=await response.json();
      if(typeof info.version!=='string'||!/^\d+\.\d+\.\d+$/.test(info.version))throw Error('Invalid version');
      available=newer(info.version,VERSION)?info.version:'';
      button.classList.toggle('has-update',!!available);
      button.textContent=available?'↻ Có bản mới':'↻ Cập nhật';
      if(available && (manual||dismissed!==available))show('Study Garden '+available+' đã sẵn sàng. Hãy lưu nội dung đang chỉnh sửa trước khi cập nhật.',true);
      else if(manual)show('Bạn đang dùng phiên bản mới nhất: '+VERSION,false);
      if('serviceWorker' in navigator){const reg=await navigator.serviceWorker.getRegistration(base.href); if(reg)reg.update().catch(()=>{});}
    }catch(e){if(manual)show('Chưa kiểm tra được phiên bản. Kiểm tra kết nối mạng rồi thử lại.',false);}
    finally{checking=false;}
  }
  button.addEventListener('click',()=>check(true));
  later.addEventListener('click',()=>{dismissed=available;banner.hidden=true;});
  now.addEventListener('click',async()=>{
    if(!available)return;
    if(!confirm('Đã lưu các nội dung đang chỉnh sửa? Website sẽ tải lại, không xóa dữ liệu cá nhân.'))return;
    now.disabled=true;
    try{
      // Only remove registrations belonging to this exact app scope.
      if('serviceWorker' in navigator){const regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.filter(r=>r.scope===base.href).map(r=>r.unregister()));}
      if('caches' in window){const keys=await caches.keys();await Promise.all(keys.filter(k=>/^study-garden-v\d/.test(k)).map(k=>caches.delete(k)));}
      const url=new URL(location.href);url.searchParams.set('garden_update',available+'-'+Date.now());location.replace(url.href);
    }catch(e){now.disabled=false;show('Không thể cập nhật tự động. Hãy thử lại.',true);}
  });
  button.title='Phiên bản '+VERSION+' • Kiểm tra cập nhật';
  check();setInterval(check,60000);
  window.addEventListener('online',()=>check());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});
})();
