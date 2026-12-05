const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('app.js','utf8');const c=vm.createContext({});vm.runInContext(s.slice(s.indexOf('function filterAccounts('),s.indexOf('function stopDirectory('))+';this.filter=filterAccounts',c);
const rows=[{uid:'a',email:'me@example.com'},{uid:'b',email:'Zoe@example.com'},{uid:'c',email:'anh@example.com'},{uid:'d',email:null},{uid:'e',email:'ME@example.com'}];const run=q=>Array.from(c.filter(rows,'a','me@example.com',q),x=>x.uid);
assert.deepEqual(run(''),['c','b']);assert.deepEqual(run('  ZOE '),['b']);assert.deepEqual(run('anh'),['c']);assert.deepEqual(run('none'),[]);assert.equal(rows.length,5);console.log('PASS 5 directory assertions');
