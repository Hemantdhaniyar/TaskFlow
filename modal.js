/* TaskFlow - modal and confirm dialog helpers */
/* modal helpers */
function modal(h){var m=document.getElementById("md");m.innerHTML='<div class="mb">'+h+'</div>';m.hidden=false}
function closeM(){var m=document.getElementById("md");m.hidden=true;m.innerHTML=""}
var askFn=null;
function ask(t,msg,ok,fn){askFn=fn;modal('<h3>'+t+'</h3><p class="sub" style="margin:8px 0 0">'+msg+'</p><div class="mf"><button class="btn g" onclick="closeM()">Cancel</button><button class="btn d" onclick="var f=askFn;closeM();f()">'+ok+'</button></div>')}
document.getElementById("md").addEventListener("mousedown",function(e){if(e.target==this)closeM()});
document.addEventListener("keydown",function(e){if(e.key=="Escape")closeM()});
