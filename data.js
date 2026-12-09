/* EcoSort AI — educational waste knowledge base.
   Guidance is indicative. Always follow local municipal and authorised collection rules. */
const WASTE_ITEMS = [
  {name:"Banana peel",keys:["banana peel","banana skin"],category:"wet",emoji:"🍌",why:"Fruit peels are biodegradable organic waste.",advice:"Place with segregated wet waste for municipal processing or composting where accepted. Keep it separate from dry recyclables."},
  {name:"Vegetable scraps",keys:["vegetable scrap","vegetable peel","potato peel","onion peel"],category:"wet",emoji:"🥕",why:"Most uncooked vegetable scraps are biodegradable.",advice:"Keep in a covered wet-waste container and send for composting or the local wet-waste collection stream."},
  {name:"Leftover food",keys:["leftover food","cooked food","food waste"],category:"wet",emoji:"🍚",why:"Food waste is generally biodegradable, though local systems may specify how it is collected.",advice:"Keep separate from dry recyclables. Follow your local collection rules; avoid adding packaging or non-compostable material."},
  {name:"Tea leaves",keys:["tea leaves","tea waste","coffee grounds"],category:"wet",emoji:"🍵",why:"Used tea leaves and coffee grounds are organic material.",advice:"Add to wet waste or a suitable home composting system. Check whether tea bags are compostable before adding them."},
  {name:"Dry leaves",keys:["dry leaves","garden waste","leaves","grass clippings"],category:"wet",emoji:"🍂",why:"Garden trimmings are biodegradable organic matter.",advice:"Keep garden waste separate. Compost or use the designated garden-waste collection service where available."},
  {name:"Newspaper",keys:["newspaper","old newspaper"],category:"dry",emoji:"📰",why:"Clean, dry newspaper is commonly recyclable paper.",advice:"Keep it dry and free of food or oil. Bundle or place with accepted dry recyclables."},
  {name:"Cardboard box",keys:["cardboard","cardboard box","carton box"],category:"dry",emoji:"📦",why:"Clean cardboard can usually be recovered as paper fibre.",advice:"Flatten it and keep it dry. Remove excessive food contamination and check local acceptance."},
  {name:"Plastic bottle",keys:["plastic bottle","pet bottle","water bottle"],category:"dry",emoji:"🧴",why:"Some plastic bottles, including many PET bottles, are recyclable where collection exists.",advice:"Empty the bottle, keep it clean and dry, and place it in the accepted dry-recyclables stream. Do not assume every plastic type is accepted."},
  {name:"Glass bottle",keys:["glass bottle","glass jar"],category:"dry",emoji:"🍾",why:"Glass containers can be recycled through suitable collection systems.",advice:"Keep separate from food waste. Handle broken glass carefully and follow local wrapping and collection instructions."},
  {name:"Aluminium can",keys:["aluminium can","aluminum can","soda can","metal can"],category:"dry",emoji:"🥫",why:"Many metal beverage and food cans are recyclable.",advice:"Empty the can and place with accepted dry recyclables. Avoid sharp edges when handling."},
  {name:"Clean metal",keys:["metal scrap","steel can","tin can"],category:"dry",emoji:"🔩",why:"Many common metal items can be recovered by recyclers.",advice:"Keep dry and use a suitable scrap dealer or local dry-waste channel. Separate sharp or bulky items safely."},
  {name:"Paper",keys:["paper","office paper","notebook paper"],category:"dry",emoji:"📄",why:"Clean, dry paper is commonly recyclable.",advice:"Keep it dry and free of food, grease and mixed materials. Check local recycling acceptance."},
  {name:"Battery",keys:["battery","aa battery","aaa battery","cell battery","button cell"],category:"hazardous",emoji:"🔋",why:"Batteries may contain substances that require special handling and can create fire or pollution risks.",advice:"Do not put loose batteries in ordinary wet or dry waste. Keep them safely aside and use a designated battery take-back or collection point."},
  {name:"Paint or chemical container",keys:["paint","paint can","chemical","cleaner","solvent"],category:"hazardous",emoji:"🧪",why:"Household chemicals and residues may be hazardous and need special handling.",advice:"Keep in original labelled packaging where possible. Never pour chemicals into drains or mix products. Ask your local body about safe collection."},
  {name:"Fluorescent lamp",keys:["fluorescent lamp","tube light","cfl","bulb"],category:"hazardous",emoji:"💡",why:"Some lamps contain materials that require careful handling if broken or discarded.",advice:"Keep intact and separate. Use a designated collection channel; do not crush or dismantle."},
  {name:"Expired medicine",keys:["expired medicine","medicine","tablet","syrup"],category:"hazardous",emoji:"💊",why:"Medicines should not be casually mixed with household waste or poured into drains.",advice:"Ask a pharmacist, healthcare provider or local authority about a safe medicine take-back option. Keep away from children and pets."},
  {name:"Mobile phone",keys:["mobile phone","old phone","smartphone","phone"],category:"ewaste",emoji:"📱",why:"Discarded phones are electrical and electronic equipment (e-waste).",advice:"Use a producer take-back programme, authorised collection centre or registered e-waste recycler. Remove personal data before handing it over."},
  {name:"Charger or cable",keys:["charger","charging cable","usb cable","earphones","headphones"],category:"ewaste",emoji:"🔌",why:"Chargers, cables and accessories are electronic waste when discarded.",advice:"Keep aside and send through an authorised e-waste collection or take-back channel. Do not burn or dismantle cables."},
  {name:"Laptop",keys:["laptop","computer","keyboard","mouse","monitor"],category:"ewaste",emoji:"💻",why:"Computers and their parts are e-waste.",advice:"Back up and erase personal data, then use an authorised take-back or registered e-waste recycler. Do not dismantle the device yourself."},
  {name:"Plastic wrapper",keys:["plastic wrapper","chips packet","snack packet","multilayer packaging"],category:"dry",emoji:"🍬",why:"Flexible and multilayer packaging can be difficult to recycle and may not be accepted in ordinary dry-waste collection.",advice:"Keep separate from wet waste and check local collection or producer take-back options. Do not assume it is recyclable just because it is plastic."},
  {name:"Thermocol",keys:["thermocol","styrofoam","polystyrene"],category:"dry",emoji:"🧊",why:"Foamed plastic may have limited recycling options depending on local facilities.",advice:"Keep clean and dry, and check whether your local dry-waste collector accepts it. Avoid burning it."},
  {name:"Cloth",keys:["old clothes","cloth","fabric","textile"],category:"dry",emoji:"👕",why:"Reusable textiles are better donated or reused; some textile streams can recover fibre.",advice:"Donate wearable items. Keep unusable textiles separate and check for a textile collection programme."}
];
const CATEGORY_INFO = {
  wet:{label:"Wet / biodegradable",bin:"Green stream",emoji:"🍃",color:"#5b9a69",description:"Organic material that can break down naturally.",tip:"Keep separate from dry recyclables; use local composting or wet-waste collection."},
  dry:{label:"Dry / recyclable",bin:"Blue stream",emoji:"📦",color:"#6092bd",description:"Clean, dry material that may be recovered through recycling.",tip:"Empty, keep clean and dry, and check local acceptance rules."},
  hazardous:{label:"Domestic hazardous",bin:"Designated marked container",emoji:"⚠️",color:"#d29b45",description:"Household items that need special handling.",tip:"Keep separate and use a designated collection point. Never mix chemicals."},
  ewaste:{label:"E-waste",bin:"Authorised e-waste channel",emoji:"🔌",color:"#927bb5",description:"Discarded electrical and electronic equipment.",tip:"Use authorised take-back, collection or registered recycling channels."}
};
const POPULAR_LOOKUPS = ["Banana peel","Plastic bottle","Battery","Newspaper","Mobile phone","Cardboard box","Tea leaves","Charger","Glass bottle","Old clothes"];
const QUIZ_QUESTIONS = [
 {q:"Which item is usually suitable for the wet / biodegradable stream?",a:["Banana peel","Glass bottle","Mobile phone","Aluminium can"],correct:0,why:"Fruit peels are organic material and are generally biodegradable."},
 {q:"What should you do with a used household battery?",a:["Put it with food scraps","Use a designated collection point","Burn it safely outdoors","Mix it with paper"],correct:1,why:"Batteries need separate handling and should go to an appropriate take-back or collection channel."},
 {q:"Which action helps keep paper recyclables suitable for recovery?",a:["Soak them in water","Mix with food waste","Keep them clean and dry","Burn them first"],correct:2,why:"Clean, dry paper is generally easier to recover than wet or food-contaminated paper."},
 {q:"Where should an old mobile phone go?",a:["Wet waste bin","Compost pit","Ordinary mixed waste","Authorised e-waste channel"],correct:3,why:"Phones are e-waste and should be returned through an authorised collection or take-back route."},
 {q:"What is a good first step before recycling a plastic bottle?",a:["Empty it and check local rules","Fill it with food scraps","Bury it","Burn the label and bottle"],correct:0,why:"Emptying a container and following local acceptance rules helps prevent contamination."},
 {q:"Which statement is the safest general advice for household chemicals?",a:["Mix different cleaners","Pour leftovers into a drain","Keep labelled and seek designated disposal","Put all containers in compost"],correct:2,why:"Keep products labelled and separate; ask local authorities about safe collection and never mix chemicals."}
];

// Expanded question bank: five distinct question formats for every known waste item.
const QUIZ_BANK = (() => {
  const labels={wet:"Wet / biodegradable",dry:"Dry / recyclable",hazardous:"Domestic hazardous",ewaste:"E-waste"};
  const distractors={wet:["Dry / recyclable","Domestic hazardous","E-waste"],dry:["Wet / biodegradable","Domestic hazardous","E-waste"],hazardous:["Wet / biodegradable","Dry / recyclable","E-waste"],ewaste:["Wet / biodegradable","Dry / recyclable","Domestic hazardous"]};
  const bank=[...QUIZ_QUESTIONS];
  WASTE_ITEMS.forEach((item,idx)=>{
    const right=labels[item.category], wrong=distractors[item.category];
    const forms=[
      {q:`Which stream is the usual starting point for ${item.name.toLowerCase()}?`,a:[right,...wrong],why:item.why},
      {q:`You found a ${item.name.toLowerCase()}. Which handling advice best matches it?`,a:[...wrong.slice(0,2),right,wrong[2]],why:item.advice,correct:2},
      {q:`Which item belongs to the ${right.toLowerCase()} learning group?`,a:[item.name,"Used cooking oil", "Mixed household dust", "Unknown chemical mixture"],correct:0,why:item.why},
      {q:`What is the most responsible next step for ${item.name.toLowerCase()}?`,a:["Mix it with all household waste", "Follow the item's separate handling guidance", "Burn it", "Leave it in an open public place"],correct:1,why:item.advice},
      {q:`True or false: ${item.name} should be handled according to local collection guidance.`,a:["True", "False", "Only on weekends", "Only if it is new"],correct:0,why:"Local collection systems differ. " + item.advice}
    ];
    forms.forEach((f,j)=>{
      let correct=f.correct;
      if(correct===undefined) correct=0;
      bank.push({id:`item-${idx}-${j}`,q:f.q,a:f.a,correct,why:f.why,category:item.category,difficulty:j<2?"easy":j===2?"medium":"hard"});
    });
  });
  // Add scenario questions using all four category concepts.
  const scenarios=[
    ["A clean, dry newspaper is ready for collection. What should you do?",["Keep it with accepted dry recyclables","Soak it first","Put it in e-waste","Mix it with batteries"],0,"Clean, dry paper is commonly recyclable; follow local acceptance rules.","easy"],
    ["A household battery is no longer needed. Which choice is safest?",["Place it in compost","Use a designated battery collection point","Burn it","Put it loose in mixed waste"],1,"Batteries need separate handling and an appropriate take-back route.","easy"],
    ["A phone still contains personal data before e-waste handover. What should happen first?",["Back up and erase personal data","Break the phone open","Put it in wet waste","Burn the cable"],0,"Prepare the device and use an authorised e-waste channel.","medium"],
    ["A plastic wrapper has multiple bonded layers. What should you assume?",["It is always recyclable","It may need a special collection route; check locally","It is compostable","It belongs with batteries"],1,"Multilayer packaging is not accepted in every ordinary recycling stream.","hard"],
    ["Which combination is a useful compost mix for a suitable home system?",["Plant scraps and dry leaves","Batteries and food scraps","Glass and paper clips","Chemical cleaner and leaves"],0,"Suitable plant scraps can be balanced with dry brown material.","medium"]
  ];
  scenarios.forEach((x,i)=>bank.push({id:`scenario-${i}`,q:x[0],a:x[1],correct:x[2],why:x[3],difficulty:x[4]}));
  return bank;
})();
