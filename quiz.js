(() => {
const root=document.querySelector("#quiz"), bank=window.QUESTIONS||[], subject=root.dataset.subject;
const key="cours-quiz-"+subject;
const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const button=(txt,fn,cls)=>{let b=el("button",txt,cls);b.type="button";b.onclick=fn;return b};
const shuffled=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let queue=[],i=0,score=0,misses=[],locked=false;
let best=0;try{best=Number(localStorage.getItem(key)||0)}catch{}
const clear=()=>root.replaceChildren();
function start(){clear();root.append(el("h2","Choisis ton entraînement"),el("p",bank.length+" questions dans la banque · Objectif : au moins 120 questions uniques.", "muted"));
 if(bank.length<120){root.append(el("p","QCM en préparation : les questions seront ajoutées et vérifiées lorsque les documents seront disponibles.","notice"));return;}
 const bar=el("div",undefined,"toolbar"), chapter=el("select"), amount=el("select"), l1=el("label","Chapitre"),l2=el("label","Nombre de questions");
 function option(select,text,value){const o=el("option",text);o.value=value;select.append(o)}
 option(chapter,"Tous les chapitres","");[...new Set(bank.map(q=>q.chapter))].sort().forEach(x=>option(chapter,x,x));
 [[10,"10 questions"],[20,"20 questions"],[40,"40 questions"],[0,"Toutes les questions"]].forEach(([v,t])=>option(amount,t,v));
 l1.append(chapter);l2.append(amount);bar.append(l1,l2);root.append(bar,el("p","Meilleur résultat sur cet appareil : "+best+" %","muted"),button("Commencer",()=>{const pool=bank.filter(q=>!chapter.value||q.chapter===chapter.value);queue=shuffled(pool).slice(0,Number(amount.value)||pool.length);i=score=0;misses=[];show()}));}
function show(){if(i>=queue.length){result();return}clear();locked=false;const q=queue[i];const prog=el("progress");prog.max=queue.length;prog.value=i;root.append(el("p",q.chapter+" · Question "+(i+1)+"/"+queue.length+" · Score "+score,"muted"),prog,el("p",q.question,"question"));const opts=el("div",undefined,"options");const feedback=el("p");feedback.setAttribute("aria-live","polite");const next=button(i+1===queue.length?"Voir le résultat":"Suivante",()=>{i++;show()});next.hidden=true;
const choices=shuffled(q.options.map((text,index)=>({text,index})));
for(const c of choices){const b=button(c.text,()=>{if(locked)return;locked=true;const ok=c.index===q.correct;if(ok)score++;else misses.push(q);for(const n of opts.children){n.disabled=true;if(Number(n.dataset.index)===q.correct)n.classList.add("correct");else if(n===b)n.classList.add("wrong")}feedback.textContent=(ok?"Bonne réponse. ":"Réponse incorrecte. ")+q.explanation;next.hidden=false},"option");b.dataset.index=c.index;opts.append(b)}
root.append(opts,feedback,next);}
function result(){clear();let pct=Math.round(score/queue.length*100);if(pct>best){best=pct;try{localStorage.setItem(key,String(best))}catch{}}root.append(el("h2","Résultat : "+score+"/"+queue.length+" ("+pct+" %)"),el("p",misses.length?"Révise les questions manquées pour progresser.":"Toutes les réponses sont correctes !"));const actions=el("div",undefined,"actions");actions.append(button("Nouvelle session",start));if(misses.length)actions.append(button("Rejouer les erreurs",()=>{queue=shuffled(misses);i=score=0;misses=[];show()},"secondary"));root.append(actions)}
start();
})();