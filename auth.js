/* TaskFlow - login and sign up */
/* ---------- login / sign up ---------- */
var AM="login",$=function(i){return document.getElementById(i)};
function mode(m){AM=m;var su=m=="signup";
 $("nl").style.display=$("hint").style.display=$("terms").style.display=su?"":"none";$("rem").style.display=su?"none":"flex";
 $("at").textContent=su?"Create your account":"Welcome back.";
 $("as").textContent=su?"A fresh start for your best work.":"Good to see you. Let’s get back into flow.";
 $("ap").placeholder=su?"Create a strong password":"Enter your password";$("ap").autocomplete=su?"new-password":"current-password";
 $("ab").textContent=su?"Create account":"Sign in";$("er").textContent="";
 $("sw").innerHTML=su?'Already have an account? <a onclick="mode(\'login\')">Sign in</a>':'New to TaskFlow? <a onclick="mode(\'signup\')">Create an account</a>'}
mode("login");
$("gg").onclick=function(){toast("Google sign-in isn’t available in this demo")};
$("fp").onclick=function(){toast("Password reset isn’t available in this demo")};
$("eye").onclick=function(){var p=$("ap");p.type=p.type=="password"?"text":"password"};
$("af").addEventListener("submit",function(ev){ev.preventDefault();
 var er=$("er"),name=$("an").value.trim(),email=$("ae").value.trim().toLowerCase(),pw=$("ap").value,us=DB.get("users",[]),u=us.filter(function(x){return x.email==email})[0];
 if(email.indexOf("@")<1||email.indexOf(".")<0){er.textContent="Enter a valid email address.";return}
 if(AM=="signup"){
  if(!name){er.textContent="Please enter your full name.";return}
  if(pw.length<8||!/[A-Za-z]/.test(pw)||!/[0-9]/.test(pw)){er.textContent="Use 8+ characters with letters and numbers.";return}
  if(!$("tc").checked){er.textContent="Please agree to the Terms and Privacy Policy.";return}
  if(u){er.textContent="An account with this email already exists. Try signing in.";return}
  var salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
  hash(pw,salt).then(function(h){var nu={id:"u"+Date.now(),name:name,email:email,salt:salt,hash:h,created:new Date().toISOString()};us.push(nu);
   if(DB.set("users",us)){$("af").reset();startApp(nu);toast("Welcome to TaskFlow, "+name.split(" ")[0])}})
 }else{
  if(!u){er.textContent="No account found for this email. Create one first.";return}
  hash(pw,u.salt).then(function(h){if(h!=u.hash){er.textContent="Incorrect password.";return}
   var rem=$("rm").checked;$("af").reset();$("rm").checked=true;startApp(u,rem)})
 }});
$("ae").addEventListener("input",function(){$("er").textContent=""});
