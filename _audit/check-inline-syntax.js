const fs=require('fs'),path=require('path'),os=require('os');
const html=fs.readFileSync('admin-ui.html','utf8');
const scripts=[...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const main=scripts[scripts.length-1];
const f=path.join(os.tmpdir(),'jdp-main-check.js');
fs.writeFileSync(f,main);
require('child_process').execFileSync(process.execPath,['--check',f]);
console.log('INLINE SCRIPT SYNTAX OK ('+main.length+' chars)');
