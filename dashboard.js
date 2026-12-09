let categoryChartInstance=null,quizChartInstance=null;
function renderDashboard(){
  const s=getState();
  const counts={wet:0,dry:0,hazardous:0,ewaste:0};
  s.itemsExplored.forEach(x=>{if(counts[x.category]!==undefined)counts[x.category]++;});
  const ctx=document.getElementById("categoryChart");
  if(ctx && window.Chart){
    if(categoryChartInstance)categoryChartInstance.destroy();
    categoryChartInstance=new Chart(ctx,{type:"doughnut",data:{labels:["Wet","Dry","Hazardous","E-waste"],datasets:[{data:[counts.wet,counts.dry,counts.hazardous,counts.ewaste],backgroundColor:["#72a77a","#78a5c5","#d5a65b","#9b88bd"],borderWidth:0,hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,cutout:"68%",plugins:{legend:{position:"bottom",labels:{usePointStyle:true,boxWidth:7,padding:16,font:{size:9,family:"DM Sans"}}}}}});
    if(quizChartInstance)quizChartInstance.destroy();
    const recent=s.quizAttempts.slice(-6);
    quizChartInstance=new Chart(document.getElementById("quizChart"),{type:"bar",data:{labels:recent.map((x,i)=>`Try ${i+1}`),datasets:[{label:"Score",data:recent.map(x=>x.score),backgroundColor:"#78a982",borderRadius:5,maxBarThickness:25}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,max:150,ticks:{stepSize:30,font:{size:9}},grid:{color:"#eef1ec"}},x:{ticks:{font:{size:9}},grid:{display:false}}},plugins:{legend:{display:false}}}});
  }
  const ranks=[{name:"Seedling",min:0},{name:"Sprout",min:100},{name:"Sapling",min:250},{name:"Eco Champion",min:500}];
  const rank=[...ranks].reverse().find(r=>s.points>=r.min)||ranks[0];
  const next=ranks.find(r=>r.min>s.points);
  document.getElementById("dashPoints").textContent=s.points;
  document.getElementById("scoreTrack").style.width=`${next?Math.min(100,(s.points-rank.min)/(next.min-rank.min)*100):100}%`;
  document.getElementById("rankName").textContent=rank.name;
  document.getElementById("nextRank").textContent=next?`${next.min-s.points} points to ${next.name}`:"Top rank reached!";
  const badges=[{id:"first",name:"First step",icon:"🌱",ok:s.itemsExplored.length>=1},{id:"sorter",name:"Sorter",icon:"♻️",ok:s.itemsExplored.length>=5},{id:"quiz",name:"Quiz whiz",icon:"🧠",ok:s.quizAttempts.length>=1},{id:"perfect",name:"Perfect 6",icon:"🏅",ok:s.quizAttempts.some(x=>x.score===60)},{id:"explorer",name:"Explorer",icon:"🧭",ok:new Set(s.itemsExplored.map(x=>x.category)).size>=4},{id:"points",name:"Century",icon:"💯",ok:s.points>=100}];
  document.getElementById("badgeCount").textContent=`${badges.filter(x=>x.ok).length} of ${badges.length} unlocked`;
  document.getElementById("badgeRow").innerHTML=badges.map(b=>`<div class="badge-item ${b.ok?"unlocked":""}"><span>${b.icon}</span><small>${b.name}</small></div>`).join("");
  const list=document.getElementById("activityList");
  list.innerHTML=s.activity.length?s.activity.slice(0,8).map(a=>`<div class="activity-row"><span class="activity-icon">${a.type==="quiz"?"✎":"♻"}</span><div><b>${escapeHTML(a.title)}</b><small>${escapeHTML(a.detail||"") } • ${new Date(a.date).toLocaleString()}</small></div><span class="activity-points">+${a.points||0} pts</span></div>`).join(""):`<div class="empty-activity">Your activity will appear here as you explore EcoSort.</div>`;
}