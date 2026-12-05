(function(root){
function parseMusicLink(raw){
 const u=new URL(String(raw).trim());
 if(u.protocol!=='https:'||u.username||u.password||u.port)throw Error('Chỉ chấp nhận liên kết HTTPS chính thức.');
 const host=u.hostname, parts=u.pathname.split('/').filter(Boolean), valid=/^[A-Za-z0-9_-]{11}$/, list=u.searchParams.get('list');
 if(['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','youtu.be'].includes(host)){
 let video=host==='youtu.be'?parts[0]:parts[0]==='watch'?u.searchParams.get('v'):['shorts','live','embed'].includes(parts[0])?parts[1]:null;
 if(video&&valid.test(video))return {provider:'YouTube',url:'https://www.youtube.com/watch?v='+video,embed:'https://www.youtube-nocookie.com/embed/'+video};
 if(list&&/^[A-Za-z0-9_-]{2,150}$/.test(list))return {provider:'YouTube',url:'https://www.youtube.com/playlist?list='+list,embed:'https://www.youtube-nocookie.com/embed/videoseries?list='+list};
 }
 if(host==='open.spotify.com'){
 if(/^intl-[a-z-]+$/.test(parts[0]))parts.shift();if(parts[0]==='embed')parts.shift();
 const [kind,id]=parts;if(['track','album','playlist','episode','show','artist'].includes(kind)&&/^[A-Za-z0-9]{22}$/.test(id)&&parts.length===2)return {provider:'Spotify',url:'https://open.spotify.com/'+kind+'/'+id,embed:'https://open.spotify.com/embed/'+kind+'/'+id};
 }
 throw Error('Link YouTube / Spotify không hợp lệ hoặc chưa được hỗ trợ.');
}
root.parseMusicLink=parseMusicLink;if(typeof module!=='undefined')module.exports={parseMusicLink};
})(globalThis);
