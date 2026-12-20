/* TaskFlow - team members */
/* team */
function addMember(){modal('<h3>Add team member</h3><form class="f" style="margin-top:14px" novalidate onsubmit="saveMember(event)"><label>Full name<input id="mn" maxlength="40" placeholder="Full name"></label><label>Role<input id="mr" maxlength="40" placeholder="Role"></label><div class="err" id="te"></div><div class="mf" style="margin-top:0"><button type="button" class="btn g" onclick="closeM()">Cancel</button><button class="btn" type="submit">Add member</button></div></form>');setTimeout(function(){var x=document.getElementById("mn");if(x)x.focus()},30)}
function saveMember(e){e.preventDefault();var n=document.getElementById("mn").value.trim(),r=document.getElementById("mr").value.trim()||"Team member";
 if(!n){document.getElementById("te").textContent="Please enter a name.";return}
 if(M.some(function(m){return m.n.toLowerCase()==n.toLowerCase()})){document.getElementById("te").textContent="This member already exists.";return}
 M.push({n:n,r:r});DB.set("team_"+U.id,M);act("added "+n+" to the team");closeM();toast("Member added");render()}
function delMember(i){var m=M[i];ask("Remove member?",esc(m.n)+" will be removed. Their tasks move to you.","Remove",function(){T.forEach(function(t){if(t.who==m.n)t.who=M[0].n});M.splice(i,1);DB.set("team_"+U.id,M);saveT();toast("Member removed");render()})}
