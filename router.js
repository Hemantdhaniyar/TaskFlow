/* TaskFlow - render function, router and theme toggle */
function render(keep){
 if(!U)return;
 var r=(location.hash||"#dashboard").slice(1);if(!R[r])r="dashboard";
 document.getElementById("nav").innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'" class="'+(n[0]==r?"on":"")+'"><span>'+n[2]+'</span>'+n[1]+(n[0]=="tasks"?'<em>'+T.length+'</em>':"")+'</a>'}).join("");
 v.innerHTML=R[r]();
 if(keep){var i=v.querySelector("input[placeholder^=Search]");if(i){i.focus();i.setSelectionRange(99,99)}}
}
document.getElementById("q").addEventListener("input",function(){search=this.value;if(location.hash!="#tasks")location.hash="tasks";else render()});
document.getElementById("th").onclick=function(){var d=document.documentElement,dk=getComputedStyle(d).getPropertyValue("--bg").trim()=="#14162A";d.setAttribute("data-theme",dk?"light":"dark");DB.set("theme",dk?"light":"dark")};
window.addEventListener("hashchange",function(){window.scrollTo(0,0);render()});
