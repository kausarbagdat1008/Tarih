// TARİH local server: zero dependencies. Data in data.json
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const DB=path.join(__dirname,'data.json');
let db=fs.existsSync(DB)?JSON.parse(fs.readFileSync(DB)):{users:{},sessions:{},resets:{}};
const save=()=>fs.writeFileSync(DB,JSON.stringify(db,null,1));
const hash=(p,s)=>crypto.scryptSync(p,s,32).toString('hex');
const send=(r,c,o)=>{r.writeHead(c,{'Content-Type':'application/json'});r.end(JSON.stringify(o))};
const MIME={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css'};
http.createServer((q,r)=>{
 if(!q.url.startsWith('/api/')){
  let f=path.join(__dirname,'public',q.url==='/'?'index.html':q.url.split('?')[0]);
  if(!f.startsWith(path.join(__dirname,'public'))||!fs.existsSync(f))return send(r,404,{error:'not found'});
  r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});return r.end(fs.readFileSync(f));}
 let b='';q.on('data',d=>b+=d);q.on('end',()=>{
  let j={};try{j=JSON.parse(b||'{}')}catch{}
  const tok=(q.headers.authorization||'').replace('Bearer ','');const em=db.sessions[tok];const u=em&&db.users[em];
  const ep=q.url.split('?')[0];
  if(ep==='/api/register'){
   const e=(j.email||'').toLowerCase().trim();
   if(!/^\S+@\S+\.\S+$/.test(e)||(j.password||'').length<6)return send(r,400,{error:'Invalid email or password (min 6)'});
   if(db.users[e])return send(r,409,{error:'Email already registered'});
   const s=crypto.randomBytes(16).toString('hex');
   db.users[e]={salt:s,hash:hash(j.password,s),grade:+j.grade||8,lang:j.lang==='kk'?'kk':'en',progress:{days:{},wrong:{},saved:[],topics:[],scores:[]}};
   const t=crypto.randomBytes(24).toString('hex');db.sessions[t]=e;save();return send(r,200,{token:t});}
  if(ep==='/api/login'){
   const e=(j.email||'').toLowerCase().trim(),x=db.users[e];
   if(!x||hash(j.password||'',x.salt)!==x.hash)return send(r,401,{error:'Wrong email or password'});
   const t=crypto.randomBytes(24).toString('hex');db.sessions[t]=e;save();return send(r,200,{token:t});}
  if(ep==='/api/reset-request'){const e=(j.email||'').toLowerCase();
   if(db.users[e]){const c=crypto.randomBytes(4).toString('hex');db.resets[e]=c;save();console.log(`[RESET CODE for ${e}]: ${c}`);}
   return send(r,200,{ok:true});}
  if(ep==='/api/reset'){const e=(j.email||'').toLowerCase(),x=db.users[e];
   if(!x||!db.resets[e]||db.resets[e]!==j.code||(j.password||'').length<6)return send(r,400,{error:'Invalid code or password'});
   x.salt=crypto.randomBytes(16).toString('hex');x.hash=hash(j.password,x.salt);delete db.resets[e];save();return send(r,200,{ok:true});}
  if(!u)return send(r,401,{error:'auth'});
  if(ep==='/api/logout'){delete db.sessions[tok];save();return send(r,200,{ok:true});}
  if(ep==='/api/me'&&q.method==='GET')return send(r,200,{email:em,grade:u.grade,lang:u.lang,progress:u.progress});
  if(ep==='/api/me'&&q.method==='POST'){
   if(j.grade)u.grade=+j.grade;if(j.lang)u.lang=j.lang==='kk'?'kk':'en';
   if(j.progress&&typeof j.progress==='object')u.progress=j.progress;save();return send(r,200,{ok:true});}
  send(r,404,{error:'not found'});});
}).listen(process.env.PORT||3000,()=>console.log('TARİH on http://localhost:'+(process.env.PORT||3000)));
