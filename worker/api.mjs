const topics=new Set(['general','ideas','support','walking-party','battle-lab','deep-magic','guardia-duel','dissidia-tactics']);
const avatars=new Set(['Terra','Locke','Edgar','Sabin','Celes','Shadow','Cyan','Gau','Setzer','Mog','Relm','Strago','Gogo','Umaro','General Leo','Kefka','Crono','Marle','Lucca','Frog','Robo','Ayla','Magus',"Mario","Luigi","Goomba","Koopa Troopa","Piranha Plant","Goomboss","Shy Guy","Blooper","Big Yoshi","Thwomp","Wario","Waluigi","Pile Driver Micro-Goomba","King Boo","Lakitu","Foreman Spike","Jumpman","Kamek","Bullet Bill","Power Bowser","Wart","Dry Bones","Shy Gal & Shy Guy","Vivian","Geno","Ninji","Bowsette","MX Luigi","Fawful","Heavy Bowser","MX","Bowser Jr.","Ultra Instinct Luigi","King Bowser"]);
const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
export async function api(request,env){
 const u=new URL(request.url);if(u.pathname!='/api/posts')return json({error:'Not found'},404);
 if(!env.DB)return json({error:'Community service unavailable'},503);
 if(request.method==='GET'){const topic=u.searchParams.get('topic');if(!topics.has(topic))return json({error:'Unknown board'},400);const r=await env.DB.prepare("SELECT id,username,avatar,body,created_at FROM posts WHERE topic=? AND status='approved' ORDER BY created_at DESC LIMIT 100").bind(topic).all();return json({posts:r.results});}
 if(request.method!=='POST')return json({error:'Method not allowed'},405);
 const origin=request.headers.get('origin');if(origin&&origin!==u.origin)return json({error:'Invalid origin'},403);
 let v;try{const body=await request.text();if(body.length>8000)return json({error:'Message too long'},413);v=JSON.parse(body)}catch{return json({error:'Invalid message'},400)}
 const {topic,avatar,website}=v??{};const username=typeof v?.username==='string'?v.username.trim():'';const body=typeof v?.body==='string'?v.body.trim():'';
 if(!topics.has(topic)||!avatars.has(avatar)||username.length<1||username.length>32||body.length<3||body.length>2000||website)return json({error:'Check your name, avatar, and message.'},400);
 const raw=(request.headers.get('cf-connecting-ip')||'local')+'|'+new Date().toISOString().slice(0,10);const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));const key=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
 const now=new Date().toISOString();const cutoff=new Date(Date.now()-3600000).toISOString();
 const count=await env.DB.prepare('SELECT count(*) AS n FROM posts WHERE rate_key=? AND created_at>?').bind(key,cutoff).first();
 if(count?.n>=8)return json({error:'Please wait before submitting another message.'},429);
 await env.DB.prepare("INSERT INTO posts (id,topic,username,avatar,body,created_at,status,rate_key) VALUES (?,?,?,?,?,?,'approved',?)").bind(crypto.randomUUID(),topic,username,avatar,body,now,key).run();return json({status:'approved'},201);
}
