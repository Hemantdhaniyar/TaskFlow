/* TaskFlow - data actions: clear, export, delete account */
/* data */
function resetTasks(){ask("Clear all tasks?","All your tasks will be permanently removed.","Clear all",function(){T=[];saveT();act("cleared all tasks");toast("All tasks cleared");render()})}
function exportT(){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(T,null,2)],{type:"application/json"}));a.download="taskflow-tasks.json";a.click();toast("Tasks exported")}
function delAcc(){ask("Delete account?","This permanently removes your account and all its tasks from this browser.","Delete account",function(){var id=U.id;DB.set("users",DB.get("users",[]).filter(function(u){return u.id!=id}));["tasks_","settings_","team_","act_"].forEach(function(x){DB.del(x+id)});logout();toast("Account deleted")})}
