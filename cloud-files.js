/* Private Supabase Storage, authorized by the current Firebase ID token. */
window.GardenCloudFiles=(()=>{
 const LIMIT=50*1000*1000;
 function config(){const c=window.GARDEN_STORAGE;if(!c?.url||!c?.key)return null;const u=new URL(c.url);if(u.protocol!=='https:'||!u.hostname.endsWith('.supabase.co'))throw Error('Supabase URL khong hop le');return {...c,url:u.origin};}
 function path(uid,key){if(!/^[A-Za-z0-9_-]+$/.test(uid)||!/^[A-Za-z0-9_-]+$/.test(key))throw Error('Invalid file ID');return `${uid}/${key}`;}
 async function request(u,key,method,blob){const c=config();if(!c)throw Error('Chua cau hinh Supabase Storage');const token=await u.getIdToken();const p=path(u.uid,key);const endpoint=c.url+'/storage/v1/object/'+(method==='GET'?'authenticated/':'')+'garden-private/'+p;const headers={apikey:c.key,Authorization:'Bearer '+token};if(blob){headers['Content-Type']=blob.type||'application/octet-stream';headers['x-upsert']='false';}const r=await fetch(endpoint,{method,headers,body:blob,cache:'no-store'});if(!r.ok){const t=await r.text();throw Error(`Cloud ${method}: ${r.status} ${t.slice(0,180)}`);}return method==='GET'?r.blob():null;}
 async function upload(u,key,blob){if(!blob||blob.size>LIMIT)throw Error('Cloud: toi da 50 MB (50.000.000 byte)');await request(u,key,'POST',blob);}
 return {LIMIT,configured:()=>!!config(),upload,download:(u,key)=>request(u,key,'GET'),remove:(u,key)=>request(u,key,'DELETE')};
})();
