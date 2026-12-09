function findWasteItem(query){
  const q=String(query||"").toLowerCase().trim(); if(!q)return null;
  let item=WASTE_ITEMS.find(x=>x.name.toLowerCase()===q||x.keys.some(k=>k===q)); if(item)return item;
  item=WASTE_ITEMS.find(x=>x.keys.some(k=>q.includes(k)||k.includes(q))); return item||null;
}
function itemSteps(item){
  const by={
    wet:["Keep the material separate from dry recyclables.","Remove wrappers, plastic and other non-organic material.","Place it in the local wet-waste stream or a suitable compost system."],
    dry:["Empty the item and remove leftover contents.","Clean it when practical and let it dry.","Separate components if local rules require it, then use the accepted dry-recycling route."],
    hazardous:["Keep the item separate from ordinary household waste.","Keep it in its original labelled container where possible.","Use a designated take-back or collection point; ask your local authority if unsure."],
    ewaste:["Keep the device or accessory aside; do not dismantle or burn it.","Back up and erase personal data from devices when relevant.","Return it through a producer take-back programme or authorised e-waste collection channel."]
  }; return by[item.category]||[];
}
function renderClassification(item,target){
  const info=CATEGORY_INFO[item.category],steps=itemSteps(item);
  const tips={wet:"Tip: keep wet waste covered and separate; suitable plant scraps may be composted.",dry:"Tip: clean, dry recyclables are easier to recover. Acceptance varies by material and location.",hazardous:"Safety tip: never mix household chemicals or pour leftovers into drains.",ewaste:"Safety tip: use authorised collection channels and do not dismantle electronics."};
  const reuse=item.category==="wet"?"Compost suitable plant-based scraps where a suitable system is available.":item.category==="dry"?"Consider repairing, donating or reusing the item before recycling.":"If it still works, consider a safe repair, take-back or donation option before disposal.";
  target.innerHTML=`<article class="result-card enhanced-result"><div class="item-visual"><span>${item.emoji||"♻️"}</span><small>ITEM GUIDE</small></div><div class="result-heading"><div><small>SUGGESTED CATEGORY</small><h3>${escapeHTML(item.name)}</h3></div><span class="result-tag">${escapeHTML(info.label)}</span></div><p>${escapeHTML(item.why)}</p><div class="result-advice"><b>💡 QUICK ECO TIP</b><p>${escapeHTML(tips[item.category])}</p></div><div class="steps-block"><b>WHAT TO DO — STEP BY STEP</b><ol>${steps.map(x=>`<li>${escapeHTML(x)}</li>`).join("")}</ol></div><div class="result-advice"><b>♻ REUSE / RECOVERY IDEA</b><p>${escapeHTML(reuse)}</p></div><div class="result-advice warning-advice"><b>AVOID</b><p>${item.category==="hazardous"?"Do not mix chemicals, burn items or place batteries in ordinary bins.":item.category==="ewaste"?"Do not burn, break open or put electronics in ordinary wet/dry waste.":item.category==="dry"?"Do not assume every plastic or mixed-material package is accepted for recycling.":"Do not add plastic, glass or hazardous waste to compost."}</p></div><div class="result-actions"><button type="button" data-save-item="${escapeHTML(item.name)}">＋ Save to my activity (+5 pts)</button><button type="button" data-category-jump="${item.category}">Learn category →</button></div><small class="local-caveat">Guidance is educational; local municipal collection rules take priority.</small></article>`;
  target.querySelector("[data-save-item]").addEventListener("click",()=>recordItem(item));
  target.querySelector("[data-category-jump]").addEventListener("click",()=>navigateTo("categories"));
}
function classifyInput(input,target){const item=findWasteItem(input);if(item){renderClassification(item,target);return item;}target.innerHTML=`<div class="empty-state"><span>⌕</span><b>No exact match found</b><small>Try a simpler item name or check local municipal guidance for unusual waste.</small></div>`;return null;}
function escapeHTML(str){return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
