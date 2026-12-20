/* TaskFlow - global state, constants and helper functions */
var NAV=[["dashboard","Dashboard","▦"],["tasks","My tasks","☰"],["kanban","Kanban board","▥"],["calendar","Calendar","▣"],["team","Team","☺"],["settings","Settings","⚙"]];
var SEED=[];
var T=[],U=null;
var COL={"Alex M.":"#C98B7A","Priya S.":"#B47AC9","James W.":"#5086E8","Maya R.":"#3FA67F","Leo K.":"#D98A1F"};
var DT=[];
var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function hc(w){var h=0,i;for(i=0;i<w.length;i++)h=(h*31+w.charCodeAt(i))|0;return "hsl("+(Math.abs(h)%360)+",45%,52%)"}
function av(w){return '<div class="av" style="background:'+(COL[w]||hc(w))+'">'+esc(w.split(" ").map(function(x){return x[0]||""}).join("").slice(0,2).toUpperCase())+'</div>'}
function sc(s){return s=="Completed"?"s-Done":s=="To Do"?"s-To":"s-In"}
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function fd(s){var p=s.split("-");return MO[+p[1]-1]+" "+(+p[2])}
function addD(n){var d=new Date();d.setDate(d.getDate()+n);return iso(d)}
var TODAY=iso(new Date());
function norm(t){if(t.d!=null&&!t.due){t.due=addD(t.d-17);delete t.d}if(!t.due)t.due=TODAY;return t}
var v=document.getElementById("view"),filt="All",search="",srt="d",S={a:1,b:1,c:0},M=[],A=[],cal={y:new Date().getFullYear(),m:new Date().getMonth()};
function pend(){return T.filter(function(t){return t.s!="Completed"}).sort(function(a,b){return a.due<b.due?-1:a.due>b.due?1:0})}
function rel(d){return d==TODAY?"Today":d==addD(1)?"Tomorrow":d<TODAY?"Overdue · "+fd(d):fd(d)}
function act(m){A.unshift({u:U.name.split(" ")[0],m:m,t:Date.now()});A=A.slice(0,8);DB.set("act_"+U.id,A)}
function ago(t){var s=(Date.now()-t)/1000;return s<60?"just now":s<3600?Math.floor(s/60)+"m ago":s<86400?Math.floor(s/3600)+"h ago":Math.floor(s/86400)+"d ago"}
function head(c,t,s,b){return '<div class="crumb">Workspace / '+c+'</div><div class="top"><div><h1>'+t+'</h1><p class="sub">'+s+'</p></div>'+(b===false?'':b||'<button class="btn" onclick="add()">+ Create task</button>')+'</div>'}
function toast(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},1800)}
