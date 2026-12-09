const STORAGE_KEY="ecosort-ai-state-v1";
function defaultState(){return {points:0,itemsExplored:[],quizAttempts:[],bestQuiz:0,activity:[]};}
function getState(){try{return {...defaultState(),...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")};}catch(e){return defaultState();}}
function saveState(s){localStorage.setItem(STORAGE_KEY,JSON.stringify(s));}
function recordItem(item){
  const s=getState();s.itemsExplored.push({name:item.name,category:item.category,date:new Date().toISOString()});s.points+=5;
  s.activity.unshift({type:"item",title:`Identified ${item.name}`,detail:CATEGORY_INFO[item.category].label,points:5,date:new Date().toISOString()});
  saveState(s);refreshAll();showToast(`${item.name} added to your activity · +5 points`);
}
function refreshAll(){
  const s=getState();
  document.getElementById("homeItems").textContent=s.itemsExplored.length;
  document.getElementById("homePoints").textContent=s.points;
  document.getElementById("homeQuiz").textContent=s.quizAttempts.length?`${s.bestQuiz}/100`:"—";
  document.getElementById("homeCategories").textContent=`${new Set(s.itemsExplored.map(x=>x.category)).size}/4`;
  document.getElementById("sideProgress").style.width=`${Math.min(100,s.points)}%`;
  document.getElementById("sideProgressText").textContent=`${s.points} / 100 eco points`;
  document.getElementById("quizBest").textContent=s.quizAttempts.length?`${s.bestQuiz}/100`:"Not yet played";
  document.getElementById("quizBestText").textContent=s.quizAttempts.length?"Your best quiz score is saved on this device.":"Complete a challenge to record your personal best on this device.";
  renderDashboard();
}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2600);}
function navigateTo(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));
  document.querySelectorAll(".nav-link[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  const title=document.querySelector(`.nav-link[data-page="${page}"]`)?.textContent.trim()||"Overview";
  document.getElementById("pageTitle").textContent=title;
  document.getElementById("sidebar").classList.remove("open");
  window.location.hash=page;
  if(page==="dashboard")renderDashboard();
  window.scrollTo({top:0,behavior:"smooth"});
}
function initApp(){
  document.querySelectorAll(".nav-link[data-page]").forEach(b=>b.addEventListener("click",()=>navigateTo(b.dataset.page)));
  document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigateTo(b.dataset.go)));
  document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>navigateTo("categories")));
  document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
  document.getElementById("profileButton").addEventListener("click",()=>showToast("Your progress is saved locally in this browser."));
  document.getElementById("classifyButton").addEventListener("click",()=>classifyInput(document.getElementById("wasteInput").value,document.getElementById("classifierResult")));
  document.getElementById("wasteInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("classifyButton").click();});
  document.querySelectorAll("[data-item]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("wasteInput").value=b.dataset.item;document.getElementById("classifyButton").click();}));
  document.getElementById("popularItems").innerHTML=POPULAR_LOOKUPS.map(x=>`<button data-popular="${escapeHTML(x)}">${escapeHTML(x)}</button>`).join("");
  document.getElementById("popularItems").querySelectorAll("[data-popular]").forEach(b=>b.addEventListener("click",()=>{navigateTo("classifier");document.getElementById("wasteInput").value=b.dataset.popular;classifyInput(b.dataset.popular,document.getElementById("classifierResult"));}));
  document.querySelectorAll(".mode-tab").forEach(b=>b.addEventListener("click",()=>{
    document.querySelectorAll(".mode-tab").forEach(x=>x.classList.toggle("active",x===b));
    document.getElementById("searchMode").classList.toggle("hidden",b.dataset.mode!=="search");
    document.getElementById("photoMode").classList.toggle("hidden",b.dataset.mode!=="photo");
  }));
  document.getElementById("wasteImage").addEventListener("change",e=>{
    const file=e.target.files[0];if(!file)return;
    if(file.size>5*1024*1024){showToast("Please choose an image smaller than 5 MB.");e.target.value="";return;}
    const reader=new FileReader();reader.onload=ev=>{document.getElementById("imagePreview").src=ev.target.result;document.getElementById("imagePreviewWrap").classList.remove("hidden");};reader.readAsDataURL(file);
  });
  document.getElementById("removeImage").addEventListener("click",()=>{document.getElementById("wasteImage").value="";document.getElementById("imagePreview").src="";document.getElementById("imagePreviewWrap").classList.add("hidden");});
  document.getElementById("photoClassify").addEventListener("click",()=>classifyInput(document.getElementById("photoDescription").value,document.getElementById("photoResult")));
  document.getElementById("photoDescription").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("photoClassify").click();});
  document.getElementById("startQuiz").addEventListener("click",startQuiz);
  const resetModal=document.getElementById("resetConfirmModal");
  const closeResetModal=()=>{resetModal?.classList.remove("is-open");resetModal?.setAttribute("aria-hidden","true");};
  document.getElementById("resetProgress").addEventListener("click",()=>{
    if(!resetModal)return;
    resetModal.classList.add("is-open");
    resetModal.setAttribute("aria-hidden","false");
    document.getElementById("confirmResetEverything")?.focus();
  });
  document.getElementById("cancelResetEverything").addEventListener("click",closeResetModal);
  document.getElementById("confirmResetEverything").addEventListener("click",()=>{
    // These are the only browser-storage keys used by this project for user progress.
    // Keep ecosort-language and all interface preferences untouched.
    saveState(defaultState());
    localStorage.removeItem("ecosort-search-history-v1");
    if(typeof resetQuizSession==="function")resetQuizSession();
    if(typeof renderHistory==="function")renderHistory();
    closeResetModal();
    refreshAll();
    showToast("All EcoSort progress has been reset.");
  });
  resetModal?.addEventListener("click",e=>{if(e.target===resetModal)closeResetModal();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&resetModal?.classList.contains("is-open"))closeResetModal();});
  refreshAll();
  const initial=window.location.hash.replace("#","");if(initial&&document.getElementById(`page-${initial}`))navigateTo(initial);
}
document.addEventListener("DOMContentLoaded",initApp);