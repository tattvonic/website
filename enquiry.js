/* Shared by business.html and corporate-gifting.html. Change the WhatsApp number here. */
(function(){
var WA="917984900570";
function link(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
function $(i){return document.getElementById(i)}
[].forEach.call(document.querySelectorAll("[data-wa]"),function(a){a.href=link(a.getAttribute("data-wa"))});
if($("num")){$("num").textContent="+"+WA.replace(/^(\d{2})(\d{5})(\d{5})$/,"$1 $2 $3");$("num").href="https://wa.me/"+WA}
[].forEach.call(document.querySelectorAll("form[data-topic]"),function(f){
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var l=["Hello Tattvonic, I want to enquire about "+f.getAttribute("data-topic")+".",""];
    [].forEach.call(f.querySelectorAll("[name]"),function(el){var v=(el.value||"").trim();if(v)l.push(el.getAttribute("data-l")+": "+v)});
    var u=link(l.join("\n")),w=window.open(u,"_blank");
    if(w){w.opener=null}else{location.href=u}
  });
});
var io="IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add("in");io.unobserve(t);setTimeout(function(){t.classList.remove("rv","in")},1200)}})},{threshold:.12}):null;
if(io)[].forEach.call(document.querySelectorAll("section h2,.sub,.photo,.form,details"),function(el){el.classList.add("rv");io.observe(el)});
})();
