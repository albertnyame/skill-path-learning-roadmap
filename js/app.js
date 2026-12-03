var LS={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var COL={Engineering:["#06b6d4","#cffafe"],Design:["#8b5cf6","#ede9fe"],Data:["#10b981","#d1fae5"],Business:["#f59e0b","#fef3c7"]};
var CATALOG=[
{id:"fe",cat:"Engineering",title:"Frontend Web Developer",desc:"Go from zero to building responsive, interactive web apps with modern tooling.",ms:["HTML & CSS basics","JavaScript fundamentals","Git & GitHub","Responsive layouts","React basics","TypeScript","State management","Testing","APIs & data fetching","Deploy a project"],h:94},
{id:"ux",cat:"Design",title:"UI/UX Design Master",desc:"Learn the end-to-end product design process, from principles to shipped design systems.",ms:["Design principles","User research","Wireframing","Prototyping","Visual design","Usability testing","Design systems","Portfolio"],h:63},
{id:"da",cat:"Data",title:"Data Analyst",desc:"Collect, clean and visualise data to answer real questions.",ms:["Spreadsheets","SQL","Python basics","Data cleaning","Visualisation","Statistics","Dashboards"],h:80},
{id:"pm",cat:"Business",title:"Product Management",desc:"Learn to discover, prioritise and ship products people want.",ms:["Product thinking","Discovery","Roadmapping","Metrics","Stakeholders","Launch"],h:55}];
var S={user:LS.get("sp_session"),tab:"paths",mode:"login",err:"",open:null,state:null,anim:true,q:"",f:"All",busy:false,show:false};
function day(o){var d=new Date();d.setDate(d.getDate()-(o||0));return d.toISOString().slice(0,10)}
function def(){return{active:["fe","ux"],done:{fe:[0,1],ux:[0]},log:{}}}
function st(){var k="sp_state_"+S.user.email;if(!S.state||S.stKey!==k){S.stKey=k;S.state=LS.get(k)||def();S.state.log=S.state.log||{}}return S.state}
function save(){LS.set(S.stKey,S.state)}
function cat(id){return CATALOG.filter(function(c){return c.id===id})[0]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)}
function streak(){var l=st().log,n=0,o=l[day(0)]?0:1;while(l[day(o+n)])n++;return n}
function bar(p,col){return '<div class="bar"><i style="background:'+col+';width:'+(S.anim?0:p)+'%" data-w="'+p+'"></i></div>'}
function greet(){var h=new Date().getHours();return h<12?"Good morning":h<18?"Good afternoon":"Good evening"}
function toast(m){var t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}
function confetti(x,y,n){var cs=["#4f6ef7","#22b8e0","#f59e0b","#10b981","#ec4899","#8b5cf6"];for(var i=0;i<n;i++){var e=document.createElement("div");e.className="cf";e.style.left=x+"px";e.style.top=y+"px";e.style.background=cs[i%6];e.style.setProperty("--x",(Math.random()*240-120)+"px");e.style.setProperty("--y",(Math.random()*-200-20)+"px");e.style.setProperty("--r",(Math.random()*720)+"deg");document.body.appendChild(e);setTimeout(function(el){el.remove()},1000,e)}}
function pathCard(c){var s=st(),d=(s.done[c.id]||[]).length,p=Math.round(d/c.ms.length*100),col=COL[c.cat],hrs=Math.round(c.h*d/c.ms.length);
return '<div class="card hv" onclick="openPath(\''+c.id+'\')"><span class="tag" style="background:'+col[1]+';color:#0f172a">'+c.cat.toUpperCase()+'</span><h3>'+c.title+'</h3><p>'+c.desc+'</p><div class="row"><span>'+d+'/'+c.ms.length+' milestones</span><b style="color:'+col[0]+'">'+p+'%</b></div>'+bar(p,col[0])+'<div class="meta"><span>⏱ '+hrs+'/'+c.h+'h</span><span>✓ '+d+' done</span><span>▷ '+(c.ms.length-d)+' left</span></div></div>'}
function login(){var s=S.mode==="login";
return '<div class="auth view"><div><div class="brand">✦ SKILL PATH</div><h1>'+(s?"Welcome back 👋":"Start your journey")+'</h1><div class="sub" style="margin-bottom:22px">'+(s?"Log in to pick up where you left off.":"Create an account and map your learning.")+'</div></div><div class="card" id="fc">'+
(s?"":'<div class="fld"><label>Full name</label><input type="text" id="nm" autocomplete="name" placeholder="Albert"></div>')+
'<div class="fld"><label>Email</label><input type="email" id="em" autocomplete="email" placeholder="you@example.com"></div><div class="fld"><label>Password</label><input type="password" id="pw" autocomplete="'+(s?"current-password":"new-password")+'" placeholder="At least 6 characters" oninput="strength(this.value)"><button class="eye" type="button" onclick="eye()" aria-label="Show password">👁</button>'+(s?"":'<div class="str"><i></i><i></i><i></i><i></i></div>')+'</div>'+
'<div class="err" id="er">'+esc(S.err)+'</div><button class="btn" id="go" onclick="submitAuth()">'+(s?"Log in":"Create account")+'</button></div>'+
'<div style="text-align:center"><button class="ghost" onclick="S.mode=\''+(s?"signup":"login")+'\';S.err=\'\';render()">'+(s?"No account? Sign up":"Have an account? Log in")+'</button></div><p class="sub" style="text-align:center;font-size:12px">Demo: accounts are stored only in this browser.</p></div>'}
function eye(){var p=document.getElementById("pw");p.type=p.type==="password"?"text":"password"}
function strength(v){var n=0;if(v.length>=6)n++;if(v.length>=10)n++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))n++;if(/\d/.test(v)||/\W/.test(v))n++;var b=document.querySelectorAll(".str i"),c=["#e11d48","#f59e0b","#22b8e0","#10b981"];for(var i=0;i<b.length;i++)b[i].style.background=i<n?c[n-1]:""}
function fail(m){S.err=m;S.busy=false;render();var f=document.getElementById("fc");f.classList.add("shake")}
function submitAuth(){if(S.busy)return;var em=document.getElementById("em").value.trim().toLowerCase(),pw=document.getElementById("pw").value,nm=S.mode==="signup"?document.getElementById("nm").value.trim():"";var users=LS.get("sp_users")||{};
if(!/^\S+@\S+\.\S+$/.test(em))return fail("Enter a valid email address.");
if(pw.length<6)return fail("Password must be at least 6 characters.");
if(S.mode==="signup"&&!nm)return fail("Please enter your name.");
S.busy=true;var b=document.getElementById("go");b.disabled=true;b.innerHTML='<span class="spin"></span> Please wait';
setTimeout(function(){
if(S.mode==="signup"){if(users[em])return fail("An account with this email already exists.");users[em]={name:nm,pw:hash(pw)};LS.set("sp_users",users)}
else{if(!users[em]||users[em].pw!==hash(pw))return fail("Incorrect email or password.");nm=users[em].name}
S.user={email:em,name:nm};LS.set("sp_session",S.user);S.err="";S.stKey=null;S.busy=false;S.anim=true;render();toast("Welcome, "+nm.split(" ")[0]+"! 🎉")},700)}
function logout(){S.user=null;LS.set("sp_session",null);S.stKey=null;S.mode="login";S.anim=true;render()}
function go(t){S.tab=t;S.open=null;S.anim=true;render();window.scrollTo(0,0)}
function openPath(id){S.open=id;S.anim=true;render();window.scrollTo(0,0)}
function toggle(id,i,ev){var s=st(),a=s.done[id]=s.done[id]||[],k=a.indexOf(i),c=cat(id);S.anim=false;
if(k>=0)a.splice(k,1);else{a.push(i);s.log[day(0)]=(s.log[day(0)]||0)+1;var r=ev.currentTarget.getBoundingClientRect();confetti(r.left+20,r.top+10,14);
if(a.length===c.ms.length){setTimeout(function(){confetti(innerWidth/2,innerHeight/2,60);toast("🏆 Path complete: "+c.title)},150)}else toast("Milestone done! 🔥 "+streak()+"-day streak")}
save();render()}
function detail(){var c=cat(S.open),s=st(),a=s.done[c.id]||[],p=Math.round(a.length/c.ms.length*100),col=COL[c.cat];
return '<button class="ghost" onclick="S.open=null;S.anim=true;render()">← Back</button><div class="card hero" style="margin-top:6px"><span class="tag" style="background:#fff3;color:#fff">'+c.cat.toUpperCase()+'</span><h3>'+c.title+'</h3><p>'+c.desc+'</p><div class="row" style="color:#fffc"><span>'+a.length+' of '+c.ms.length+' complete</span><b>'+p+'%</b></div><div class="bar" style="background:#fff3"><i style="background:#fff;width:'+p+'%"></i></div></div><div class="card" style="padding:8px 14px">'+
c.ms.map(function(m,i){var on=a.indexOf(i)>=0;return '<div class="ms'+(on?" on":"")+'" onclick="toggle(\''+c.id+'\','+i+',event)"><div class="ck">'+(on?"✓":"")+'</div><span class="t">'+m+'</span></div>'}).join("")+'</div><button class="ghost" style="color:#e11d48" onclick="leave(\''+c.id+'\')">Remove from my paths</button>'}
function leave(id){var s=st();s.active=s.active.filter(function(x){return x!==id});save();S.open=null;S.anim=true;render();toast("Path removed")}
function join(id){var s=st();if(s.active.indexOf(id)<0)s.active.push(id);save();S.tab="paths";S.open=null;S.anim=true;render();toast("Path added ✨")}
function paths(){var s=st(),n=0;for(var k in s.done)if(s.active.indexOf(k)>=0)n+=s.done[k].length;
var hero='<div class="card hero"><div class="sub">'+greet()+', '+esc(S.user.name.split(" ")[0])+'</div><div style="font-size:22px;font-weight:800;margin:4px 0 8px">'+(streak()?"🔥 "+streak()+"-day streak":"Start a streak today")+'</div><p style="margin:0">'+n+' milestones done across '+s.active.length+' paths. Tick one off to keep going.</p></div>';
return hero+(s.active.length?s.active.map(function(i){return pathCard(cat(i))}).join(""):'<div class="card"><p>No active paths yet. Tap + or open Explore.</p></div>')}
function explore(){var s=st(),cats=["All"].concat(Object.keys(COL));
var list=CATALOG.filter(function(c){return(S.f==="All"||c.cat===S.f)&&(c.title+c.desc).toLowerCase().indexOf(S.q.toLowerCase())>=0});
return '<input type="search" id="q" placeholder="Search roadmaps…" value="'+esc(S.q)+'" oninput="S.q=this.value;S.anim=false;lst()" style="margin-bottom:12px"><div class="chips">'+cats.map(function(c){return '<button class="chip'+(S.f===c?" on":"")+'" onclick="S.f=\''+c+'\';S.anim=false;render()">'+c+'</button>'}).join("")+'</div><div id="lst">'+exList(list)+'</div>'}
function exList(list){var s=st();return list.length?list.map(function(c){var on=s.active.indexOf(c.id)>=0;return '<div class="card"><span class="tag" style="background:'+COL[c.cat][1]+';color:#0f172a">'+c.cat.toUpperCase()+'</span><h3>'+c.title+'</h3><p>'+c.desc+' ('+c.ms.length+' milestones · '+c.h+'h)</p>'+(on?'<button class="btn" disabled>✓ Added</button>':'<button class="btn" onclick="join(\''+c.id+'\')">Start this path</button>')+'</div>'}).join(""):'<div class="card"><p>No roadmaps match that search.</p></div>'}
function lst(){var list=CATALOG.filter(function(c){return(S.f==="All"||c.cat===S.f)&&(c.title+c.desc).toLowerCase().indexOf(S.q.toLowerCase())>=0});document.getElementById("lst").innerHTML=exList(list)}
function stats(){var s=st(),tm=0,td=0,th=0,hl=0;s.active.forEach(function(i){var c=cat(i),d=(s.done[i]||[]).length;tm+=c.ms.length;td+=d;th+=c.h;hl+=Math.round(c.h*d/c.ms.length)});
var p=tm?Math.round(td/tm*100):0,C=2*Math.PI*44,best=Math.max(streak(),s.best||0);if(best>(s.best||0)){s.best=best;save()}
function box(i,l,v,o){return '<div class="card hv"><div class="ico">'+i+'</div><div class="sub" style="letter-spacing:.06em;font-size:11px;margin-top:10px">'+l+'</div><div class="big">'+v+'</div><div class="sub" style="font-size:12px">'+o+'</div></div>'}
var days=[],mx=1;for(var i=6;i>=0;i--){var dd=new Date();dd.setDate(dd.getDate()-i);var k=dd.toISOString().slice(0,10);var v=s.log[k]||0;mx=Math.max(mx,v);days.push([["S","M","T","W","T","F","S"][dd.getDay()],v])}
return '<div class="card"><div class="ring"><svg width="116" height="116" viewBox="0 0 110 110" style="flex:none"><defs><linearGradient id="g"><stop offset="0" stop-color="#4f6ef7"/><stop offset="1" stop-color="#22b8e0"/></linearGradient></defs><circle cx="55" cy="55" r="44" fill="none" stroke="var(--tr)" stroke-width="9"/><circle cx="55" cy="55" r="44" fill="none" stroke="url(#g)" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+(S.anim?0:C*p/100)+' 999" data-d="'+(C*p/100)+'" style="transition:stroke-dasharray 1.2s cubic-bezier(.2,.8,.2,1)" transform="rotate(-90 55 55)"/><text x="55" y="60" text-anchor="middle" font-size="22" font-weight="800" fill="var(--tx)">'+p+'%</text></svg><div><b>Overall progress</b><div class="sub" style="margin-top:6px">'+td+' of '+tm+' milestones completed across '+s.active.length+' paths.</div><div class="sub" style="margin-top:6px">🏆 '+hl+'h logged of '+th+'h planned</div></div></div></div>'+
'<div class="grid">'+box("🔥","CURRENT STREAK",streak()+"d","Best: "+best+"d")+box("⏱","HOURS LOGGED",hl+"h","of "+th+"h")+box("✅","MILESTONES",td,"of "+tm)+box("🎯","PATHS",s.active.length,"active")+'</div>'+
'<div class="card"><b>This week</b><div class="wk">'+days.map(function(d){return '<div><b style="height:'+(S.anim?0:d[1]/mx*100)+'%" data-h="'+(d[1]/mx*100)+'"></b>'+d[0]+'</div>'}).join("")+'</div></div>'+
'<div class="card"><div style="font-weight:700">'+esc(S.user.name)+'</div><div class="sub" style="margin-bottom:12px">'+esc(S.user.email)+'</div><button class="btn" style="background:#e11d48;box-shadow:none" onclick="logout()">Log out</button></div>'}
function theme(){var r=document.documentElement,dark=(r.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))==="dark";r.setAttribute("data-theme",dark?"light":"dark");LS.set("sp_theme",dark?"light":"dark")}
function addDlg(){var s=st(),opts=CATALOG.filter(function(c){return s.active.indexOf(c.id)<0}),d=document.getElementById("dlg");
d.innerHTML='<h3 style="margin:0 0 14px">Add a path</h3>'+(opts.length?opts.map(function(c){return '<div class="card hv" style="padding:14px;margin-bottom:10px" onclick="document.getElementById(\'dlg\').close();join(\''+c.id+'\')"><b>'+c.title+'</b><div class="sub">'+c.cat+' · '+c.ms.length+' milestones</div></div>'}).join(""):'<p class="sub">You’ve added every available path.</p>')+'<button class="ghost" onclick="document.getElementById(\'dlg\').close()">Close</button>';d.showModal()}
function render(){var a=document.getElementById("app");
if(!S.user){a.innerHTML=login();return}
var T={paths:["My Skill Paths",st().active.length+" active paths"],explore:["Explore","Discover new roadmaps"],stats:["Stats","Your learning analytics"]}[S.tab];
var body=S.open?detail():S.tab==="paths"?paths():S.tab==="explore"?explore():stats();
a.innerHTML='<div class="wrap"><header><div><div class="brand">✦ SKILL PATH</div><h1>'+(S.open?cat(S.open).title:T[0])+'</h1><div class="sub">'+(S.open?"Tap a milestone to complete it":T[1])+'</div></div><button class="icon" onclick="theme()" aria-label="Toggle theme">◐</button></header><div class="view">'+body+'</div></div>'+
(S.tab==="paths"&&!S.open?'<button class="fab" onclick="addDlg()" aria-label="Add path">+</button>':'')+
'<nav>'+[["paths","☰","My Paths"],["explore","◎","Explore"],["stats","▥","Stats"]].map(function(t){return '<button class="'+(S.tab===t[0]?"on":"")+'" onclick="go(\''+t[0]+'\')"><span>'+t[1]+'</span>'+t[2]+'</button>'}).join("")+'</nav><dialog id="dlg"></dialog>';
requestAnimationFrame(function(){requestAnimationFrame(function(){
document.querySelectorAll("[data-w]").forEach(function(e){e.style.width=e.dataset.w+"%"});
document.querySelectorAll("[data-h]").forEach(function(e){e.style.height=e.dataset.h+"%"});
document.querySelectorAll("[data-d]").forEach(function(e){e.setAttribute("stroke-dasharray",e.dataset.d+" 999")});
S.anim=false});});
if(S.q&&S.tab==="explore"){var q=document.getElementById("q");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}}
var th=LS.get("sp_theme");if(th)document.documentElement.setAttribute("data-theme",th);
render();
