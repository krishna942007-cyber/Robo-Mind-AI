
/* RoboMind AI Enhancement Pack */
(function(){
 const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
 const clock=()=>$$(".rm-clock").forEach(x=>x.textContent=new Date().toLocaleTimeString([], {hour12:false})+" // LOCAL");
 setInterval(clock,1000); clock();
 window.rmToast=function(msg){let t=$("#rmToast");if(!t){t=document.createElement("div");t.id="rmToast";t.className="rm-toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)};
 $$("[data-rm-modal]").forEach(b=>b.onclick=()=>{$("#"+b.dataset.rmModal)?.classList.add("open")});
 $$(".rm-close").forEach(b=>b.onclick=()=>b.closest(".rm-modal")?.classList.remove("open"));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")$$(".rm-modal.open").forEach(m=>m.classList.remove("open"));});
 // Animated number counters
 $$(".rm-counter").forEach(el=>{let n=+el.dataset.value||0, start=0, dur=900, t0=performance.now();let f=t=>{let p=Math.min((t-t0)/dur,1);el.textContent=Math.round(start+(n-start)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
 // live telemetry pulse
 setInterval(()=>$$("[data-live-value]").forEach(el=>{let base=+el.dataset.liveValue||94;el.textContent=(base+(Math.random()*2-1)).toFixed(1)+"%"}),1800);
})();
