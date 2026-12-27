(function(){var c=window.SITE||{};document.querySelectorAll("[data-brand]").forEach(function(n){n.textContent=c.name||n.textContent});
if(c.name)document.title=document.title.replace("Your Company",c.name);
var f=document.querySelector("form");f.addEventListener("submit",function(ev){ev.preventDefault();var s=f.querySelector(".status");
if(!c.email||/example\.com$/.test(c.email)){s.textContent="Contact email not set. Add yours in config.js to turn this form on.";return}
var v=function(n){return f.elements[n].value};location.href="mailto:"+c.email+"?subject="+encodeURIComponent("Enquiry from "+v("name"))+"&body="+encodeURIComponent(v("message")+"\n\n"+v("name")+"\n"+v("email"));
s.textContent="Your email app should now be open with the message ready to send."})})();
(function(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var g=document.querySelectorAll(".gear"),t=0;function r(){t=0;g.forEach(function(n){n.setAttribute("transform","rotate("+(+n.dataset.r+n.dataset.s*scrollY*4.8/n.dataset.z)+")")})}addEventListener("scroll",function(){if(!t)t=requestAnimationFrame(r)},{passive:true})})();