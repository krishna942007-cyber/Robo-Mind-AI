
(function(){
 const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
 const toast=m=>window.rmToast?window.rmToast(m):console.log(m);
 // Index
 $("#demoMission")?.addEventListener("click",()=>{
   const box=$("#homeTrace"); if(!box)return;
   box.innerHTML='<div class="ai">[AI] Demo mission accepted</div><div>[PLAN] locate → navigate → pick → navigate → place</div><div class="ok">[CONTROL] robot trajectory optimized</div><div class="ok">[VERIFY] mission completed successfully ✓</div>';
   toast("Demo mission verified");
 });
 // Command center
 $$(".rm-btn[data-cmd]").forEach(b=>b.addEventListener("click",()=>{
   const input=$("#missionInput"); if(input){input.value=b.dataset.cmd; input.focus(); toast("Command loaded: "+b.textContent.trim())}
 }));
 $("#emergency")?.addEventListener("click",()=>{
   const st=$("#state"),rs=$("#robotStatus"),btn=$("#execute");
   if(st)st.textContent="EMERGENCY STOP"; if(rs)rs.textContent="HALTED"; if(btn)btn.disabled=false;
   toast("Emergency stop engaged");
 });
 $("#missionInput")?.addEventListener("keydown",e=>{if(e.ctrlKey&&e.key==="Enter")$("#execute")?.click()});
 setInterval(()=>{
   const feed=$("#eventFeed"); if(!feed)return;
   const t=new Date().toLocaleTimeString([], {hour12:false});
   const msgs=["CONTROL — waypoint updated","PERCEPTION — environment stable","VERIFY — trajectory safe","PLANNER — policy confidence 96%"];
   const d=document.createElement("div"); d.innerHTML="<b>"+t+"</b> "+msgs[Math.floor(Math.random()*msgs.length)];
   feed.prepend(d); while(feed.children.length>8)feed.lastElementChild.remove();
 },3200);
 // Simulation controls
 $("#weatherBtn")?.addEventListener("click",e=>{let rain=e.target.textContent.includes("CLEAR");e.target.textContent=rain?"WEATHER: RAIN":"WEATHER: CLEAR";toast(rain?"Rain scenario enabled":"Clear weather restored")});
 $("#obstacleBtn")?.addEventListener("click",()=>{const world=$(".world");if(world){let o=document.createElement("div");o.className="box rm-dynamic-obstacle";o.style.left=(35+Math.random()*35)+"%";o.style.top=(25+Math.random()*45)+"%";world.appendChild(o);toast("Dynamic obstacle inserted")}});
 $("#sensorBtn")?.addEventListener("click",()=>{document.body.classList.toggle("rm-sensor-mode");toast("Sensor overlay toggled")});
 $("#failureBtn")?.addEventListener("click",()=>{const st=$("#state");if(st){st.textContent="FAILURE DETECTED → REPLANNING";setTimeout(()=>st.textContent="MISSION RECOVERED",1700)}toast("Failure injected for recovery test")});
 // AI brain stage inspection
 $$(".brain-stage").forEach(c=>c.addEventListener("click",()=>{
   const stage=c.dataset.stage, console=$("#brainConsole"); if(console)console.innerHTML='<div class="ai">['+stage.toUpperCase()+'] stage selected</div><div>Loading internal telemetry...</div><div class="ok">[STATUS] '+stage+' pipeline healthy</div>';
   toast(stage+" module inspected");
 }));
 $("#copyJson")?.addEventListener("click",async()=>{const txt=`{"action":"navigate","target":"shelf_A","priority":"normal","verify":true}`;try{await navigator.clipboard.writeText(txt);toast("Structured plan copied")}catch(e){toast("Copy blocked by browser")}});

 // Mission search/filter
 const search=$("#missionSearch"), rows=$$(".table .row:not(.head)");
 function filterRows(){const q=(search?.value||"").toLowerCase(), active=$(".rm-filter.active")?.dataset.filter||"ALL";rows.forEach(r=>{const text=r.textContent.toLowerCase();const okQ=text.includes(q);const okF=active==="ALL"||text.includes(active.toLowerCase());r.style.display=okQ&&okF?"grid":"none"})}
 search?.addEventListener("input",filterRows);
 $$(".rm-filter").forEach(b=>b.addEventListener("click",()=>{$$(".rm-filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");filterRows()}));
 $("#exportMissions")?.addEventListener("click",()=>{
   const csv=["ID,TASK,ROBOT,TIME,STATUS",...rows.filter(r=>r.style.display!=="none").map(r=>$$("span,strong",r).map(x=>`"${x.textContent.trim()}"`).join(","))].join("\\n");
   const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="robomind-missions.csv";a.click();URL.revokeObjectURL(a.href);toast("Mission CSV exported");
 });
 // Analytics range controls
 $$(".rm-filter").forEach(b=>{if(!$("#missionSearch"))b.addEventListener("click",()=>{ $$(".rm-filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");toast("Analytics range: "+b.textContent.trim())})});
})();
