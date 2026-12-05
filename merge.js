/* Three-way merge: unchanged local branches retain remote state. */
window.gardenMerge=function merge(base,local,remote){
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(eq(base,local))return remote;
 if(eq(base,remote)||eq(local,remote))return local;
 if([base,local,remote].every(a=>Array.isArray(a)&&a.every(x=>obj(x)&&typeof x.id==='string'))){
  const b=new Map(base.map(x=>[x.id,x])),l=new Map(local.map(x=>[x.id,x])),r=new Map(remote.map(x=>[x.id,x]));
  return [...new Set([...r.keys(),...l.keys()])].map(k=>merge(b.get(k),l.get(k),r.get(k))).filter(x=>x!==undefined);
 }
 if([base,local,remote].every(obj)){const out={};for(const k of new Set([...Object.keys(base),...Object.keys(local),...Object.keys(remote)])){const v=merge(base[k],local[k],remote[k]);if(v!==undefined)Object.defineProperty(out,k,{value:v,enumerable:true,writable:true,configurable:true});}return out;}
 return local; // same-field conflict: last committed edit wins
};
