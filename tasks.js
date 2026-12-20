/* TaskFlow - task create / edit / delete / drag & drop */
/* tasks */
function add(){openTask()}
function openTask(id,due,st){
 var t=id?T.filter(function(x){return x.id==id})[0]:null;
 if(!t)t={n:"",p:"",pr:"Medium",s:st||"To Do",who:M[0].n,due:due||TODAY};
 var op=function(l,val){return l.map(function(x){return '<option'+(x==val?' selected':'')+'>'+esc(x)+'</option>'}).join("")},
 who=M.map(function(m){return m.n}),pj=[];if(who.indexOf(t.who)<0)who.push(t.who);
 T.forEach(function(x){if(pj.indexOf(x.p)<0)pj.push(x.p)});
 modal('<h3>'+(id?"Edit task":"Create task")+'</h3><form class="f" style="margin-top:14px" novalidate onsubmit="saveTask(event,'+(id||0)+')">'+
 '<label>Task name<input id="tn" maxlength="120" placeholder="What needs to be done?" value="'+esc(t.n)+'"></label>'+
 '<label>Project<input id="tp" list="pl" maxlength="60" placeholder="Project name" value="'+esc(t.p)+'"><datalist id="pl">'+pj.map(function(x){return '<option value="'+esc(x)+'">'}).join("")+'</datalist></label>'+
 '<div class="m2"><label>Priority<select id="tpr">'+op(["High","Medium","Low"],t.pr)+'</select></label><label>Status<select id="tst">'+op(["To Do","In Progress","Completed"],t.s)+'</select></label></div>'+
 '<div class="m2"><label>Assignee<select id="tw">'+op(who,t.who)+'</select></label><label>Due date<input id="td" type="date" value="'+esc(t.due)+'"></label></div>'+
 '<div class="err" id="te" role="alert"></div><div class="mf" style="margin-top:0">'+(id?'<button type="button" class="btn d" style="margin-right:auto" onclick="closeM();del('+id+')">Delete</button>':'')+'<button type="button" class="btn g" onclick="closeM()">Cancel</button><button class="btn" type="submit">'+(id?"Save changes":"Create task")+'</button></div></form>');
 setTimeout(function(){var x=document.getElementById("tn");if(x)x.focus()},30)}
function saveTask(e,id){e.preventDefault();var g=function(i){return document.getElementById(i).value},n=g("tn").trim();
 if(!n){document.getElementById("te").textContent="Please enter a task name.";return}
 var o={n:n,p:g("tp").trim()||"General",pr:g("tpr"),s:g("tst"),who:g("tw"),due:g("td")||TODAY},t,k;
 if(id){t=T.filter(function(x){return x.id==id})[0];var os=t.s;for(k in o)t[k]=o[k];act(os!=o.s?(o.s=="Completed"?"completed "+n:"moved "+n+" to "+o.s):"updated "+n)}
 else{o.id=Date.now();T.unshift(o);act("created "+n)}
 saveT();closeM();toast(id?"Task updated":"Task created");render()}
function setStatus(t,s){if(t.s==s)return;t.s=s;act(s=="Completed"?"completed "+t.n:"moved "+t.n+" to "+s)}
function toggleDone(id){T.forEach(function(t){if(t.id==id)setStatus(t,t.s=="Completed"?"To Do":"Completed")});saveT();render()}
function del(id){var t=T.filter(function(x){return x.id==id})[0];if(!t)return;
 ask("Delete task?","“"+esc(t.n)+"” will be permanently removed.","Delete",function(){T=T.filter(function(x){return x.id!=id});act("deleted "+t.n);saveT();toast("Task deleted");render()})}
function sortT(k){srt=k;render()}
function drop(e,s){e.preventDefault();var id=+e.dataTransfer.getData("t");T.forEach(function(t){if(t.id==id)setStatus(t,s)});saveT();render()}
