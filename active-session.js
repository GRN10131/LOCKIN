const MEMBERS=["Grzegorz","Wojtek","Sean","Matthew","Rupert","Jake","Jacob W"];
const LIBRARY={
"Number":["Prime numbers, factors and multiples","HCF and LCM","Fractions, decimals and percentages","Standard form","Powers and roots","Index laws","Surds","Recurring decimals","Bounds and error intervals"],
"Algebra":["Simplifying expressions","Expanding and factorising","Solving linear equations","Rearranging formulae","Sequences","Inequalities","Simultaneous equations","Quadratic equations","Algebraic fractions","Functions and iteration"],
"Ratio and Proportion":["Writing and simplifying ratios","Sharing in a ratio","Direct proportion","Inverse proportion","Best buys and unit pricing","Rates and compound measures","Proportion graphs","Growth and decay"],
"Geometry and Measures":["Angle facts and parallel lines","Polygons","Perimeter and area","Surface area and volume","Transformations","Constructions and loci","Pythagoras' theorem","Trigonometry","Circle theorems","Vectors","Similarity and congruence"],
"Statistics":["Averages and range","Sampling","Frequency tables and charts","Scatter graphs and correlation","Histograms","Cumulative frequency","Box plots"],
"Probability":["Basic probability","Combined events","Tree diagrams","Venn diagrams","Conditional probability"]
};
const $=id=>document.getElementById(id);
const subject=sessionStorage.getItem("lockinSubject")||"";
const attendees=JSON.parse(sessionStorage.getItem("lockinAttendees")||"[]");
let current=null,category=null,completed=[],ratings={};

function show(id){["library","subtopics","work","ratings"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
function renderPeople(){$("attendees").innerHTML="";attendees.forEach(n=>{const s=document.createElement("span");s.className="chip";s.textContent=n;$("attendees").appendChild(s);});}
function renderCategories(){
$("categories").innerHTML="";
Object.entries(LIBRARY).forEach(([name,topics])=>{const b=document.createElement("button");b.className="category";b.innerHTML=`<b>${name}</b><span>${topics.length} subtopics</span>`;b.onclick=()=>openCategory(name);$("categories").appendChild(b);});
}
function openCategory(name){category=name;$("category-title").textContent=name;$("topic-list").innerHTML="";
LIBRARY[name].forEach(topic=>{const done=completed.some(x=>x.topic===topic);const b=document.createElement("button");b.className="topic";b.disabled=done;b.innerHTML=`${topic}<span>${done?"✓ Done":"Select →"}</span>`;b.onclick=()=>{current=topic;$("current-topic").textContent=topic;$("current-category").textContent=category;show("work");};$("topic-list").appendChild(b);});show("subtopics");}
function renderRatings(){ratings={};$("rating-list").innerHTML="";
attendees.forEach(name=>{const row=document.createElement("div");row.className="rating-row";const person=document.createElement("span");person.className="rating-name";person.textContent=name;const buttons=document.createElement("div");buttons.className="rating-buttons";
[1,2,3,4,5].forEach(n=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>{ratings[name]=n;[...buttons.children].forEach((x,i)=>x.classList.toggle("selected",i+1===n));};buttons.appendChild(b);});row.append(person,buttons);$("rating-list").appendChild(row);});}
function saveRatings(){const missing=attendees.filter(n=>!ratings[n]);if(missing.length){$("rating-error").textContent="Please enter a rating for "+missing.join(", ")+ ".";return;}
completed.push({topic:current,category,ratings:{...ratings}});$("done-count").textContent=completed.length;current=null;show("library");renderCategories();}
$("subject-name").textContent=subject||"No subject selected";
if(!subject||!attendees.length){$("library").innerHTML="<h2>Session details missing</h2><p>Please return to setup and start again.</p>";}
else if(subject!=="Mathematics"){$("library").innerHTML=`<h2>${subject} workspace coming next</h2><p>We're building the Mathematics library first. Other subjects will be added afterwards.</p>`;}
renderPeople();if(subject==="Mathematics")renderCategories();

$("back").onclick=()=>show("library");
$("complete").onclick=()=>{renderRatings();show("ratings");};
$("cancel-rating").onclick=()=>show("work");
$("save-rating").onclick=saveRatings;
$("change-topic").onclick=()=>openCategory(category);
$("add-person").onclick=()=>{const select=$("late-person");select.innerHTML="";MEMBERS.filter(n=>!attendees.includes(n)).forEach(n=>{const o=document.createElement("option");o.value=n;o.textContent=n;select.appendChild(o);});$("arrival-error").textContent="";$("arrival-modal").classList.remove("hidden");};
$("close-arrival").onclick=()=>$("arrival-modal").classList.add("hidden");
$("confirm-arrival").onclick=()=>{const n=$("late-person").value;if(!n){$("arrival-error").textContent="Everyone is already attending.";return;}attendees.push(n);renderPeople();$("arrival-modal").classList.add("hidden");};
$("end-session").onclick=()=>{const values=completed.flatMap(x=>Object.values(x.ratings));const avg=values.length?(values.reduce((a,b)=>a+b,0)/values.length).toFixed(1):"—";$("summary-line").textContent=subject+" · "+attendees.length+" attendees";$("summary-content").innerHTML=`<div class="summary-box"><strong>${completed.length}</strong><p>Subtopics completed</p><strong>${avg}</strong><p>Average confidence</p></div>`+(completed.length?`<ul>${completed.map(x=>`<li>${x.topic}</li>`).join("")}</ul>`:"<p>No subtopics completed.</p>")+'<p>This is a browser preview only. Nothing has been saved to Supabase yet.</p>';$("summary-modal").classList.remove("hidden");};
$("finish").onclick=()=>{sessionStorage.removeItem("lockinAttendees");sessionStorage.removeItem("lockinSubject");location.href="index.html";};
