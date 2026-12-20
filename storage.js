/* TaskFlow - localStorage database, hashing and session handling */
/* ---------- localStorage database ---------- */
var DB={
 get:function(k,d){try{var x=localStorage.getItem("tf_"+k);return x?JSON.parse(x):d}catch(e){return d}},
 set:function(k,v){try{localStorage.setItem("tf_"+k,JSON.stringify(v));return true}catch(e){toast("Storage unavailable");return false}},
 del:function(k){try{localStorage.removeItem("tf_"+k)}catch(e){}}
};
function esc(x){return String(x).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function hash(pw,salt){var s=salt+":"+pw;
 if(window.crypto&&crypto.subtle&&window.TextEncoder)return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return("0"+x.toString(16)).slice(-2)}).join("")});
 var h=5381,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return Promise.resolve("f"+(h>>>0).toString(16))}
function saveT(){if(U)DB.set("tasks_"+U.id,T)}
function saveS(){if(U)DB.set("settings_"+U.id,S)}
function saveProfile(){var n=document.getElementById("pn").value.trim(),e=document.getElementById("pe").value.trim().toLowerCase(),us=DB.get("users",[]);
 if(!n||e.indexOf("@")<1){toast("Enter a valid name and email");return}
 if(us.some(function(u){return u.email==e&&u.id!=U.id})){toast("That email is already in use");return}
 var old=U.name;us.forEach(function(u){if(u.id==U.id){u.name=n;u.email=e;U=u}});if(old!=n){M[0].n=n;T.forEach(function(t){if(t.who==old)t.who=n});DB.set("team_"+U.id,M);saveT()}DB.set("users",us);saveS();paintMe();toast("Changes saved")}
function paintMe(){var m=document.getElementById("me");m.textContent=U.name.split(" ").map(function(x){return x[0]}).join("").slice(0,2).toUpperCase();m.title=U.name+" · "+U.email}
function startApp(u,rem){U=u;if(rem===false){try{sessionStorage.setItem("tf_session",u.id)}catch(e){}}else DB.set("session",u.id);
 T=DB.get("tasks_"+u.id,null)||JSON.parse(JSON.stringify(SEED));T=T.map(norm);saveT();M=DB.get("team_"+u.id,null)||[{n:u.name,r:"Owner"}].concat(JSON.parse(JSON.stringify(DT)));DB.set("team_"+u.id,M);A=DB.get("act_"+u.id,[]);if(!DB.get("clean_"+u.id,0)){var DN=["Alex M.","Priya S.","James W.","Maya R.","Leo K."];T=T.filter(function(t){return t.id>8});M=M.filter(function(m,i){return !i||DN.indexOf(m.n)<0});A=[];DB.set("clean_"+u.id,1);saveT();DB.set("team_"+u.id,M);DB.set("act_"+u.id,A)}
 S=DB.get("settings_"+u.id,S);document.body.classList.remove("guest");paintMe();render()}
function logout(){U=null;T=[];DB.del("session");try{sessionStorage.removeItem("tf_session")}catch(e){}document.body.classList.add("guest");mode("login");document.getElementById("ap").value=""}
document.getElementById("lo").onclick=function(){logout();toast("Logged out")};
