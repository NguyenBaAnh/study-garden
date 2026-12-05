/* Study Garden 2.9: pure recovery helpers; no credentials or global storage clearing. */
window.GardenStability=(()=>{
 const arrays=['folders','memoryFolders','files','memories','notes','events','timetable','focusStats','musicLinks'];
 const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const safeId=x=>typeof x==='string'&&x.length>0&&x.length<=300&&!/[<>"'\x00-\x1f]/.test(x);
 function clean(x,depth=0){if(depth>20)throw Error('Backup nested too deeply');if(Array.isArray(x))return x.map(v=>clean(v,depth+1));if(plain(x)){const out={};for(const [k,v] of Object.entries(x)){if(['__proto__','constructor','prototype'].includes(k))throw Error('Unsafe backup key');out[k]=clean(v,depth+1)}return out;}if(x===null||['string','number','boolean'].includes(typeof x))return x;throw Error('Invalid backup value');}
 function validate(raw,uid){if(!plain(raw)||raw.format!=='study-garden-backup-1'||raw.uid!==uid||!plain(raw.data)||!Array.isArray(raw.blobs))throw Error('Backup không đúng định dạng hoặc khác tài khoản');const b=clean(raw);for(const k of arrays){if(!Array.isArray(b.data[k]))throw Error('Thiếu danh sách '+k);const seen=new Set();for(const x of b.data[k]){if(!plain(x)||!(k==='focusStats'?typeof x.id==='string'&&x.id.length<=500:safeId(x.id))||seen.has(x.id))throw Error('ID không hợp lệ hoặc trùng: '+k);seen.add(x.id);if(x.url&&(!/^https?:\/\//i.test(x.url)))throw Error('Liên kết không hợp lệ');if(k==='focusStats'&&(!Number.isFinite(x.minutes)||x.minutes<0))throw Error('Thời gian không hợp lệ');}}
 for(const k of ['files','memories'])for(const x of b.data[k]){if(typeof x.title!=='string'||typeof x.folder!=='string'||(x.blob!==true&&typeof x.url!=='string'))throw Error('Metadata tệp không hợp lệ');if(x.cloudKey&&!/^[A-Za-z0-9_-]+$/.test(x.cloudKey))throw Error('Drive ID không hợp lệ');}
 for(const k of ['folders','memoryFolders'])for(const x of b.data[k])if(typeof x.name!=='string'||typeof x.parent!=='string')throw Error('Thư mục không hợp lệ');
 for(const x of b.data.notes)if(typeof x.title!=='string'||typeof x.body!=='string')throw Error('Ghi chú không hợp lệ');
 for(const x of b.data.events)if(!['title','date','time','end'].every(k=>typeof x[k]==='string'))throw Error('Lịch không hợp lệ');
 for(const x of b.data.timetable)if(typeof x.slot!=='string'||!plain(x.days))throw Error('Thời khóa biểu không hợp lệ');
 if(b.data.wall&&!(typeof b.data.wall==='string'&&(/^https?:\/\//i.test(b.data.wall)||/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(b.data.wall))))throw Error('Ảnh nền không hợp lệ');
 if(b.data.wallCloud&&!/^[A-Za-z0-9_-]+$/.test(b.data.wallCloud))throw Error('Drive ID ảnh nền không hợp lệ');
 if(b.data.focusConfig&&(!plain(b.data.focusConfig)||!Number.isInteger(b.data.focusConfig.studyMinutes)||b.data.focusConfig.studyMinutes<1||b.data.focusConfig.studyMinutes>180||!Number.isInteger(b.data.focusConfig.breakMinutes)||b.data.focusConfig.breakMinutes<1||b.data.focusConfig.breakMinutes>60))throw Error('Thời lượng không hợp lệ');
 if(b.data.nicknames&&(!plain(b.data.nicknames)||Object.values(b.data.nicknames).some(v=>typeof v!=='string')))throw Error('Biệt danh không hợp lệ');
 return b;}
 function mergeMissing(current,backup){const out=structuredClone(current);for(const k of arrays){const a=out[k]??=[];const ids=new Set(a.map(x=>x.id));for(const x of backup[k]||[])if(!ids.has(x.id)){a.push(x);ids.add(x.id)}}return out;}
 function recoverTimer(raw,now=Date.now()){if(!plain(raw)||!safeId(raw.id)||!['study','break'].includes(raw.kind)||!Number.isInteger(raw.duration)||raw.duration<1||raw.duration>10800||!Number.isInteger(raw.remaining)||raw.remaining<0||raw.remaining>raw.duration||!Number.isFinite(raw.deadline)||raw.deadline<0)return null;return {...raw,remaining:raw.deadline?Math.min(raw.remaining,Math.max(0,Math.ceil((raw.deadline-now)/1000))):raw.remaining};}
 return {arrays,validate,mergeMissing,recoverTimer};
})();
