let quizIndex=0,quizScore=0,quizAnswered=false,quizActive=false,quizSet=[],quizDifficulty="medium";
function startQuiz(){
  quizDifficulty=document.getElementById("quizDifficulty")?.value||"medium";
  const count=Number(document.getElementById("quizCount")?.value||10);
  const pool=QUIZ_BANK.filter(q=>!q.difficulty||q.difficulty===quizDifficulty||(quizDifficulty==="hard"&&q.difficulty==="medium")||(quizDifficulty==="medium"&&q.difficulty==="easy"));
  quizSet=shuffleArray(pool).slice(0,Math.min(count,pool.length));quizIndex=0;quizScore=0;quizAnswered=false;quizActive=true;renderQuizQuestion();
}
function shuffleArray(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function renderQuizQuestion(){
  const q=quizSet[quizIndex];document.getElementById("quizStep").textContent=`QUESTION ${quizIndex+1} OF ${quizSet.length} · ${quizDifficulty.toUpperCase()}`;document.getElementById("quizProgress").style.width=`${quizIndex/quizSet.length*100}%`;
  const options=q.a.map((v,i)=>({v,correct:i===q.correct}));const shuffled=shuffleArray(options);const correctIndex=shuffled.findIndex(x=>x.correct);
  const host=document.getElementById("quizContent");host.innerHTML=`<p class="eyebrow">QUESTION ${String(quizIndex+1).padStart(2,"0")}</p><h2 class="quiz-question">${escapeHTML(q.q)}</h2><div class="quiz-options">${shuffled.map((x,i)=>`<button class="quiz-option" data-answer="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span>${escapeHTML(x.v)}</button>`).join("")}</div><div id="quizFeedback"></div>`;
  host.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>answerQuestion(Number(b.dataset.answer),correctIndex,q)));
}
function answerQuestion(choice,correctIndex,q){if(quizAnswered)return;quizAnswered=true;const correct=choice===correctIndex;if(correct)quizScore+=10;
  document.querySelectorAll(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===correctIndex)b.classList.add("selected");if(i===choice&&!correct)b.style.borderColor="#d48a7c";});
  document.getElementById("quizFeedback").innerHTML=`<div class="quiz-feedback">${correct?"✓ That's right! ":"Not quite. "}${escapeHTML(q.why)}</div><button class="btn btn-primary quiz-next" id="quizNext">${quizIndex===quizSet.length-1?"See my result":"Next question →"}</button>`;
  document.getElementById("quizNext").addEventListener("click",()=>{quizIndex++;if(quizIndex<quizSet.length){quizAnswered=false;renderQuizQuestion();}else finishQuiz();});
}
function finishQuiz(){const bonus=10,total=quizScore+bonus,state=getState(),possible=quizSet.length*10;state.points+=total;state.quizAttempts.push({score:quizScore,possible,date:new Date().toISOString(),difficulty:quizDifficulty,count:quizSet.length});state.bestQuiz=Math.max(state.bestQuiz||0,quizScore);state.activity.unshift({type:"quiz",title:"Completed Eco challenge",detail:`${quizScore}/${possible} · ${quizDifficulty}`,points:total,date:new Date().toISOString()});saveState(state);refreshAll();document.getElementById("quizProgress").style.width="100%";document.getElementById("quizStep").textContent="CHALLENGE COMPLETE";document.getElementById("quizContent").innerHTML=`<div class="quiz-start"><div class="quiz-illustration">🎉</div><p class="eyebrow">WELL DONE</p><h2>You earned ${total} eco points!</h2><p>You scored ${quizScore} out of ${possible}, plus a 10-point completion bonus. Your next round will use a fresh random selection.</p><button class="btn btn-primary" id="retryQuiz">Play a new round →</button></div>`;document.getElementById("retryQuiz").addEventListener("click",startQuiz);quizActive=false;}


function resetQuizSession(){
  quizIndex=0;quizScore=0;quizAnswered=false;quizActive=false;quizSet=[];
  const step=document.getElementById("quizStep"),progress=document.getElementById("quizProgress"),content=document.getElementById("quizContent");
  if(step)step.textContent="READY TO LEARN?";
  if(progress)progress.style.width="0%";
  if(content)content.innerHTML='<div class="quiz-start"><div class="quiz-illustration">🌏</div><p class="eyebrow">READY TO LEARN?</p><h2>How eco-smart are you?</h2><p>Choose a difficulty and answer a fresh set of randomly selected questions from a 100+ question bank.</p><button class="btn btn-primary" id="startQuiz" type="button">Start the challenge →</button></div>';
  const start=document.getElementById("startQuiz");if(start)start.addEventListener("click",startQuiz);
}
