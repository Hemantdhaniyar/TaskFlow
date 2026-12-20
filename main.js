/* TaskFlow - app boot (restore session / show login) */
/* ---------- boot ---------- */
(function(){var th=DB.get("theme",null);if(th)document.documentElement.setAttribute("data-theme",th);var id=DB.get("session",null)||(function(){try{return sessionStorage.getItem("tf_session")}catch(e){return null}})(),u=DB.get("users",[]).filter(function(x){return x.id==id})[0];
 if(u)startApp(u);else document.body.classList.add("guest")})();
