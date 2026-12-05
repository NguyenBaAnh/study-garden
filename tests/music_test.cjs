const assert=require('node:assert/strict');const {parseMusicLink:p}=require('../music.js');
const v='dQw4w9WgXcQ', t='4uLU6hMCjMI75M1A2tKUQC';
for(const url of [`https://www.youtube.com/watch?v=${v}`,`https://youtu.be/${v}?si=abc`,`https://music.youtube.com/watch?v=${v}`,`https://www.youtube.com/shorts/${v}`,`https://www.youtube.com/live/${v}`])assert.equal(p(url).embed,'https://www.youtube-nocookie.com/embed/'+v);
assert.equal(p('https://www.youtube.com/playlist?list=PL12345').embed,'https://www.youtube-nocookie.com/embed/videoseries?list=PL12345');
for(const kind of ['track','album','playlist','episode','show','artist'])assert.equal(p(`https://open.spotify.com/${kind}/${t}?si=abc`).embed,`https://open.spotify.com/embed/${kind}/${t}`);
assert.equal(p(`https://open.spotify.com/intl-de/track/${t}`).provider,'Spotify');
for(const bad of ['javascript:alert(1)','http://youtu.be/'+v,'https://youtube.com.evil.test/watch?v='+v,'https://open.spotify.com@evil.test/track/'+t,'https://www.youtube.com/watch?v=bad','https://open.spotify.com/track/short','https://example.com','https://x@youtu.be/'+v])assert.throws(()=>p(bad));
console.log('PASS 21 music link assertions');
