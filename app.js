const STORE='gymTracker_v1';
const defaults={
 "PUSH A":[["Press banca",4,8,65],["Press inclinado con mancuernas",3,10,40],["Fondos asistidos",3,12,18],["Jalón de tríceps con cuerda",3,12,15.8],["Abdominal corto en máquina",3,15,36]],
 "PUSH B":[["Press inclinado con barra",4,8,70],["Aperturas en máquina",3,12,65],["Elevación lateral con mancuernas",4,12,20],["Cruce de poleas de arriba abajo",2,12,27]],
 "PULL A":[["Remo sentado en máquina",4,10,50]],
 "PULL B":[["Jalón al pecho",4,10,49.6],["Remo en máquina",4,10,60],["Remo unilateral",3,12,18],["Pullover",3,12,20.3],["Face Pull",3,12,13.5]],
 "LEGS":[]
};
const $=id=>document.getElementById(id);
const today=()=>new Date().toISOString().slice(0,10);
const fmtDate=d=>new Date(d+'T12:00:00').toLocaleDateString('es-ES',{day:'2-digit',month:'short',year:'numeric'});
const num=n=>Number(n||0).toLocaleString('es-ES',{maximumFractionDigits:1});

const personalSeed = [
 {id:"seed-push-a-2026-11-30",name:"PUSH A",date:"2026-11-30",exercises:[
  {name:"Press banca",sets:[[75,8],[75,8],[75,8],[80,6]]},
  {name:"Press inclinado mancuernas",sets:[[56,10],[56,9],[56,9]]},
  {name:"Elevación lateral cable",sets:[[6.8,10],[6.8,10],[6.8,9]]},
  {name:"Fondos asistidos",sets:[[9,10],[6,10],[6,10]]},
  {name:"Extensión tríceps sobre cabeza",sets:[[15.8,12],[13.5,11],[13.5,10]]},
  {name:"Abdominal corto máquina",sets:[[45,12],[45,12],[36,12]],note:"Registro indicado originalmente el 20/11"}
 ]},
 {id:"seed-pull-a-2026-12-01",name:"PULL A",date:"2026-12-01",exercises:[
  {name:"Dominada supina asistida",sets:[[9,10],[9,10],[9,10],[9,8]]},
  {name:"Remo sentado máquina",sets:[[64,10],[64,10],[64,10],[64,10]]},
  {name:"Jalón al pecho unilateral",sets:[[29.2,10],[29.6,10],[29.6,8]]},
  {name:"Pullover brazos rectos",sets:[[24.8,12],[24.8,12],[24.8,12]]},
  {name:"Face Pull",sets:[[13.5,15],[13.5,15],[13.5,15],[13.5,15]],note:"Registro indicado originalmente el 21/11"},
  {name:"Curl bíceps inclinado",sets:[[28,10],[28,8],[28,7]]},
  {name:"Curl martillo",sets:[[24,10],[24,9],[24,9]]}
 ]},
 {id:"seed-legs-2026-10-28",name:"LEGS",date:"2026-10-28",exercises:[
  {name:"Sentadilla",sets:[[80,8],[80,8],[80,8],[80,8]]},
  {name:"Peso muerto rumano",sets:[[80,10],[80,10],[80,10],[80,10]]},
  {name:"Prensa horizontal",sets:[[105,10],[105,10],[105,10]]},
  {name:"Curl femoral tumbado",sets:[[50,10],[50,10],[50,10],[50,9]]},
  {name:"Gemelos máquina",sets:[[70,12],[70,12],[70,12],[70,12]]},
  {name:"Extensión de cuádriceps",sets:[[52,10],[52,10],[52,10]],note:"Registro indicado originalmente el 15/10"},
  {name:"Abdominal corto máquina",sets:[[36,13],[36,13],[36,13]]}
 ]},
 {id:"seed-push-b-2026-11-27",name:"PUSH B",date:"2026-11-27",exercises:[
  {name:"Press inclinado barra",sets:[[70,8],[75,8],[75,7],[75,4]]},
  {name:"Cruce poleas arriba-abajo",sets:[[30.6,12],[30.6,9],[30.6,8]]},
  {name:"Aperturas máquina",sets:[[65,12],[65,12],[65,12]]},
  {name:"Elevación lateral mancuernas",sets:[[20,12],[20,11],[20,10],[20,9]]},
  {name:"Vuelos posteriores",sets:[[52,12],[52,12],[52,12],[52,12]],note:"Registro indicado originalmente el 12/11"},
  {name:"Jalón tríceps polea",sets:[[20.3,12],[20.3,12],[20.3,10],[20.3,9]]},
  {name:"Encogimientos de hombros",sets:[[44,10],[44,10],[44,10]],note:"Registro indicado originalmente el 09/10"}
 ]},
 {id:"seed-pull-b-2026-11-07",name:"PULL B",date:"2026-11-07",exercises:[
  {name:"Jalón al pecho",sets:[[49.6,10],[49.6,10],[49.6,10],[49.6,10]]},
  {name:"Remo máquina",sets:[[60,10],[60,10],[60,10],[60,10]]},
  {name:"Remo unilateral",sets:[[18,12],[18,12],[18,12]]},
  {name:"Pullover",sets:[[20.3,12],[20.3,12],[20.3,12]]},
  {name:"Face Pull",sets:[[13.5,12],[13.5,12],[13.5,12],[13.5,12]]},
  {name:"Curl bíceps en polea",sets:[[15.8,12],[15.8,12],[15.8,12]]},
  {name:"Curl predicador",sets:[[14,12],[14,12],[14,9]]}
 ]}
];
const hevyRepTargets={
 "PUSH A":{"press banca":["6-8"],"press inclinado con mancuernas":["8-10"],"elevacion lateral cable":["12-15"],"fondos asistidos":["10"],"extension triceps sobre cabeza":["12","11","10"],"abdominal corto maquina":["12"]},
 "PULL A":{"dominada supina asistida":["6-10"],"remo sentado maquina":["8-10"],"jalon al pecho unilateral":["10-12"],"pullover brazos rectos":["12-15"],"face pull":["15-20"],"curl biceps inclinado":["10-12"],"curl martillo":["10","9","9"]},
 "LEGS":{"sentadilla":["6-8"],"peso muerto rumano":["8-10"],"prensa horizontal":["10-12"],"curl femoral tumbado":["10","10","10","9"],"gemelos maquina":["12-15"],"extension de cuadriceps":["10","10","9"],"abdominal corto maquina":["13"]},
 "PUSH B":{"press inclinado barra":["8-10"],"cruce poleas arriba abajo":["12-15"],"aperturas maquina":["12-15"],"elevacion lateral mancuernas":["15-20"],"vuelos posteriores":["12-15"],"jalon triceps polea":["10-12"],"encogimientos hombros":["10-15"]},
 "PULL B":{"remo maquina":["8-10"],"pullover":["12-15"],"face pull":["15-20"]}
};
function normalizedExerciseName(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function repTargetFor(routine,name,index,fallback){const targets=hevyRepTargets[routine]?.[normalizedExerciseName(name)];return targets?.[index]??targets?.[targets.length-1]??fallback??''}
function personalRoutines(){const r={};personalSeed.forEach(w=>{r[w.name]=w.exercises.map(e=>({name:e.name,sets:e.sets.length,reps:e.sets[0]?.[1]||10,weight:e.sets[0]?.[0]||0}))});return r}
function personalWorkouts(){return personalSeed.map(w=>({id:w.id,name:w.name,date:w.date,exercises:w.exercises.map(e=>({name:e.name,sets:e.sets.map(([weight,reps])=>({weight,reps})),note:e.note||""}))}))}

function fresh(){return {weights:[],workouts:personalWorkouts(),routines:{...Object.fromEntries(Object.entries(defaults).map(([k,a])=>[k,a.map(x=>({name:x[0],sets:x[1],reps:x[2],weight:x[3]}))])),...personalRoutines()},personalSeedVersion:1}}
function load(){try{const old=JSON.parse(localStorage.getItem(STORE));if(!old)return fresh();const d={...fresh(),...old};d.weights=Array.isArray(d.weights)?d.weights:[];d.workouts=Array.isArray(d.workouts)?d.workouts:[];d.routines=d.routines||fresh().routines;if(!d.personalSeedVersion){const seeded=personalWorkouts();const ids=new Set(d.workouts.map(w=>String(w.id)));d.workouts=[...d.workouts,...seeded.filter(w=>!ids.has(String(w.id)))];const seedR=personalRoutines();Object.entries(seedR).forEach(([name,ex])=>{d.routines[name]=ex});d.personalSeedVersion=1;}return d}catch(e){return fresh()}}
const ACTIVE_SESSION_STORE=STORE+'_active_session';
let db=load(),activeRoutine='',session=[],sessionStartedAt=null,sessionStartedDate=null,timerInterval=null;
function save(){localStorage.setItem(STORE,JSON.stringify(db))}
function persistActiveSession(){if(!activeRoutine||!sessionStartedAt)return;try{localStorage.setItem(ACTIVE_SESSION_STORE,JSON.stringify({name:activeRoutine,startedAt:sessionStartedAt,date:sessionStartedDate||today(),session}))}catch(e){}}
function clearActiveSession(){try{localStorage.removeItem(ACTIVE_SESSION_STORE)}catch(e){}}
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}
function openView(v){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id===v));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.tab===v));if(v==='home')renderHome();if(v==='routines')renderRoutines();if(v==='session')renderTimer();if(v==='weight')renderWeight();if(v==='history')renderHistory();if(v==='stats')renderStats()}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>openView(b.dataset.tab));
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openView(b.dataset.open));
$('backupTop').onclick=()=>openView('settings');
function allSets(){return db.workouts.flatMap(w=>w.exercises.flatMap(e=>e.sets.map(s=>({...s,exercise:e.name,date:w.date,routine:w.name}))))}
function volume(workout){return workout.exercises.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(+s.weight||0)*(+s.reps||0),0),0)}
function records(){const r={};allSets().forEach(s=>{if(s.weight>0)r[s.exercise]=Math.max(r[s.exercise]||0,+s.weight)});return r}
function renderHome(){
 const weights=[...db.weights].sort((a,b)=>a.date.localeCompare(b.date)),last=weights.at(-1),prev=weights.at(-2);
 $('homeWeight').innerHTML=last?`${num(last.value)} <small>kg</small>`:'— <small>kg</small>';
 $('weightDelta').textContent=last?(prev?`${last.value-prev.value>0?'+':''}${num(last.value-prev.value)} kg respecto al registro anterior`:`Último registro: ${fmtDate(last.date)}`):'Registra tu primer peso';
 const since=new Date();since.setDate(since.getDate()-6);const wk=db.workouts.filter(w=>new Date(w.date+'T12:00:00')>=since);
 $('weekSessions').textContent=wk.length;$('weekSets').textContent=wk.reduce((n,w)=>n+w.exercises.reduce((a,e)=>a+e.sets.length,0),0);$('weekVolume').textContent=num(wk.reduce((n,w)=>n+volume(w),0))+' kg';$('prTotal').textContent=Object.keys(records()).length;
 const recent=[...db.workouts].sort((a,b)=>b.date.localeCompare(a.date))[0];
 $('latestWorkout').innerHTML=recent?`<b>${esc(recent.name)}</b><p class="muted tiny">${fmtDate(recent.date)} · ${recent.durationSec!=null?formatDuration(recent.durationSec)+' · ':''}${recent.exercises.length} ejercicios · ${recent.exercises.reduce((n,e)=>n+e.sets.length,0)} series · ${num(volume(recent))} kg de volumen</p>`:'<div class="empty">Todavía no hay entrenamientos guardados.</div>';
 $('homeRoutines').innerHTML='';Object.keys(db.routines).slice(0,4).forEach(name=>{const b=document.createElement('button');b.className='routine-card';b.innerHTML=`<span class="arrow">›</span><b>${esc(name)}</b><small>${db.routines[name].length} ejercicios</small>`;b.onclick=()=>start(name);$('homeRoutines').append(b)});
 drawChart($('homeChart'),weights.slice(-12).map(x=>({label:x.date,value:+x.value})));
}
function renderRoutines(){
 const root=$('routineList');root.innerHTML='';
 Object.entries(db.routines).forEach(([name,ex])=>{const row=document.createElement('div');row.className='panel routine-row';row.innerHTML=`<div class="meta"><b>${esc(name)}</b><small>${ex.length} ejercicios configurados</small></div><div class="row-actions"><button class="mini-btn" data-edit>Editar</button><button class="mini-btn primary" data-start>Entrenar</button></div>`;row.querySelector('[data-edit]').onclick=()=>editRoutine(name);row.querySelector('[data-start]').onclick=()=>start(name);root.append(row)});
}
function start(name){if(sessionStartedAt){if(activeRoutine===name){openView('session');startTimer();return}if(!confirm('Hay otro entreno en curso. ¿Quieres cancelarlo y empezar uno nuevo?'))return;clearActiveSession()}if(timerInterval)clearInterval(timerInterval);activeRoutine=name;sessionStartedAt=Date.now();sessionStartedDate=today();const prev=[...db.workouts].filter(w=>w.name===name).sort((a,b)=>b.date.localeCompare(a.date))[0];session=(db.routines[name]||[]).map(e=>{const old=prev?.exercises.find(x=>x.name===e.name);return {name:e.name,targetReps:e.reps||10,sets:old?.sets?.length?old.sets.map((s,i)=>({weight:+s.weight,reps:0,done:false,targetReps:repTargetFor(name,e.name,i,e.reps||10)})):Array.from({length:e.sets||3},(_,i)=>({weight:+(e.weight||0),reps:0,done:false,targetReps:repTargetFor(name,e.name,i,e.reps||10)})),last:old?.sets||null}});$('sessionName').textContent=name;$('sessionDate').textContent=fmtDate(sessionStartedDate);renderSession();openView('session');startTimer()}
function renderSession(){
 const root=$('sessionList');root.innerHTML='';
 session.forEach((ex,i)=>{const card=document.createElement('article');card.className='exercise-card';const last=ex.last?.length?`<div class="last-line">Última sesión: ${ex.last.map(s=>`${num(s.weight)} kg × ${s.reps}`).join(' · ')}</div>`:'';card.innerHTML=`<div class="exercise-top"><div><b>${esc(ex.name)}</b>${last}</div><div class="exercise-actions"><button class="mini-btn" data-history>Historial</button><button class="mini-btn" data-remove>Quitar</button></div></div><div class="set-head"><span>SERIE</span><span>PESO (KG)</span><span>REPS</span><span class="set-complete-heading" aria-label="Serie realizada">✓</span><span></span></div><div class="sets"></div><button class="add-set">＋ Añadir serie</button>`;
 const sets=card.querySelector('.sets');ex.sets.forEach((s,j)=>{const row=document.createElement('div');row.className='set-row';if(s.done)row.classList.add('is-done');const target=repTargetFor(activeRoutine,ex.name,j,s.targetReps||ex.targetReps||'reps');row.innerHTML=`<span>${j+1}</span><input type="number" min="0" step="0.1" value="${s.weight||''}" placeholder="kg"><input type="number" min="0" step="1" value="${s.reps||''}" placeholder="${escAttr(String(target))}" aria-label="Repeticiones de la serie ${j+1}, objetivo ${escAttr(String(target))}"><button class="set-done${s.done?' done':''}" type="button" aria-label="${s.done?'Desmarcar':'Marcar'} serie ${j+1} como realizada" aria-pressed="${!!s.done}">✓</button><button class="set-delete" type="button" aria-label="Eliminar serie ${j+1}">×</button>`;const ins=row.querySelectorAll('input');ins[0].oninput=()=>{s.weight=+ins[0].value;updateSessionVolume();persistActiveSession()};ins[1].oninput=()=>{s.reps=+ins[1].value;updateSessionVolume();persistActiveSession()};row.querySelector('.set-done').onclick=e=>{s.done=!s.done;const button=e.currentTarget;button.classList.toggle('done',s.done);button.setAttribute('aria-pressed',String(s.done));button.setAttribute('aria-label',`${s.done?'Desmarcar':'Marcar'} serie ${j+1} como realizada`);row.classList.toggle('is-done',s.done);persistActiveSession()};row.querySelector('.set-delete').onclick=()=>{ex.sets.splice(j,1);renderSession()};sets.append(row)});
 card.querySelector('[data-history]').onclick=()=>showExerciseHistory(ex.name);card.querySelector('[data-remove]').onclick=()=>{session.splice(i,1);renderSession()};card.querySelector('.add-set').onclick=()=>{const p=ex.sets.at(-1)||{weight:0,reps:0,targetReps:ex.targetReps||10};ex.sets.push({...p,reps:0,done:false});renderSession()};root.append(card)});
 updateSessionVolume();persistActiveSession();
}
function updateSessionVolume(){$('sessionVolume').textContent=num(session.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(+s.weight||0)*(+s.reps||0),0),0))+' kg'}
$('backToRoutines').onclick=()=>openView('routines');
$('backFromHistory').onclick=()=>openView('home');
document.addEventListener('visibilitychange',()=>{if(sessionStartedAt){persistActiveSession();if(!document.hidden)renderTimer()}});window.addEventListener('pagehide',persistActiveSession);
function restoreActiveSession(){try{const saved=JSON.parse(localStorage.getItem(ACTIVE_SESSION_STORE)||'null');if(!saved||typeof saved.name!=='string'||!Number.isFinite(+saved.startedAt)||!Array.isArray(saved.session))return false;activeRoutine=saved.name;sessionStartedAt=+saved.startedAt;sessionStartedDate=saved.date||today();session=saved.session;$('sessionName').textContent=activeRoutine;$('sessionDate').textContent=fmtDate(sessionStartedDate);renderSession();openView('session');startTimer();return true}catch(e){return false}}
function showExerciseHistory(exerciseName){const matches=db.workouts.filter(w=>w.exercises?.some(e=>normalizedExerciseName(e.name)===normalizedExerciseName(exerciseName))).sort((a,b)=>`${b.date||''}${b.id||''}`.localeCompare(`${a.date||''}${a.id||''}`));const entries=matches.map(w=>{const ex=w.exercises.find(e=>normalizedExerciseName(e.name)===normalizedExerciseName(exerciseName));return `<article class="detail-exercise"><b>${esc(w.name)} · ${fmtDate(w.date)}</b><p class="muted tiny">${w.durationSec!=null?`Entreno de ${formatDuration(w.durationSec)}<br>`:''}${(ex?.sets||[]).map((s,i)=>`${s.completed?'<span class="history-set-done" aria-label="Serie realizada">✓</span> ':''}Serie ${i+1}: ${num(s.weight)} kg × ${s.reps} reps`).join('<br>')}</p></article>`}).join('');showModal(`<h2>Historial: ${esc(exerciseName)}</h2><p class="muted">Todas las sesiones guardadas con este ejercicio.</p><div class="exercise-history-list">${entries||'<div class="empty">Todavía no hay sesiones guardadas para este ejercicio.</div>'}</div><div class="modal-actions"><button class="outline-btn" id="exerciseHistoryBack">← Volver al entreno</button></div>`);$('exerciseHistoryBack').onclick=closeModal}
function elapsedSeconds(){return sessionStartedAt?Math.max(0,Math.floor((Date.now()-sessionStartedAt)/1000)):0}
function renderTimer(){const n=elapsedSeconds(),h=String(Math.floor(n/3600)).padStart(2,'0'),m=String(Math.floor(n%3600/60)).padStart(2,'0'),s=String(n%60).padStart(2,'0');$('sessionTimer').textContent=`${h}:${m}:${s}`}
function startTimer(){renderTimer();if(timerInterval)clearInterval(timerInterval);timerInterval=setInterval(renderTimer,1000)}
$('sessionAddExercise').onclick=()=>{const name=prompt('Nombre del ejercicio:');if(name?.trim()){session.push({name:name.trim(),targetReps:10,sets:[{weight:0,reps:0,targetReps:10},{weight:0,reps:0,targetReps:10},{weight:0,reps:0,targetReps:10}],last:null});renderSession()}};
$('saveSession').onclick=()=>{const exercises=session.map(e=>({name:e.name,sets:e.sets.filter(s=>+s.reps>0).map(s=>({weight:+s.weight||0,reps:+s.reps||0,completed:!!s.done}))})).filter(e=>e.sets.length);const durationSec=elapsedSeconds();if(timerInterval)clearInterval(timerInterval);timerInterval=null;db.workouts.push({id:crypto.randomUUID?.()||String(Date.now()),name:activeRoutine,date:sessionStartedDate||today(),durationSec,exercises});save();clearActiveSession();sessionStartedAt=null;sessionStartedDate=null;session=[];activeRoutine='';toast(`Entreno guardado · ${formatDuration(durationSec)}`);openView('home')};
$('cancelSession').onclick=()=>{if(!confirm('¿Cancelar el entrenamiento? No se guardarán los ejercicios ni la duración.'))return;if(timerInterval)clearInterval(timerInterval);timerInterval=null;clearActiveSession();sessionStartedAt=null;sessionStartedDate=null;session=[];activeRoutine='';toast('Entreno cancelado sin guardar');openView('home')};
function formatDuration(total){const n=Math.max(0,Math.floor(total||0)),h=Math.floor(n/3600),m=Math.floor(n%3600/60),s=n%60;return h?`${h} h ${m} min`:m?`${m} min ${s} s`:`${s} s`;}
function editRoutine(name){
 const ex=db.routines[name]||[];let body=`<h2>Editar ${esc(name)}</h2><p class="muted">Añade, modifica o elimina ejercicios de esta rutina. Los cambios no alteran entrenamientos ya guardados.</p><div id="editRows"></div><button class="outline-btn full-btn" id="editAdd">＋ Añadir ejercicio</button><div class="modal-actions"><button class="outline-btn" id="editCancel">Cancelar</button><button class="lime-btn" id="editSave">Guardar rutina</button></div>`;
 showModal(body);const rows=$('editRows');let draft=ex.map(x=>({...x}));
 const draw=()=>{rows.innerHTML='';draft.forEach((e,i)=>{const d=document.createElement('div');d.className='detail-exercise';d.innerHTML=`<label>Ejercicio ${i+1}</label><input data-name value="${escAttr(e.name)}" placeholder="Nombre"><div class="field-row"><div><label>Series</label><input data-sets type="number" min="1" value="${e.sets||3}"></div><div><label>Repeticiones</label><input data-reps type="number" min="1" value="${e.reps||10}"></div></div><div class="field-row"><div><label>Peso inicial (kg)</label><input data-weight type="number" min="0" step=".1" value="${e.weight||0}"></div><div><label>&nbsp;</label><button class="outline-btn" data-del>Eliminar</button></div></div>`;d.querySelector('[data-del]').onclick=()=>{draft.splice(i,1);draw()};rows.append(d)})};
 draw();$('editAdd').onclick=()=>{draft.push({name:'',sets:3,reps:10,weight:0});draw()};$('editCancel').onclick=closeModal;$('editSave').onclick=()=>{const cards=[...rows.children];draft=draft.map((e,i)=>{const c=cards[i];return {name:c.querySelector('[data-name]').value.trim(),sets:+c.querySelector('[data-sets]').value||3,reps:+c.querySelector('[data-reps]').value||10,weight:+c.querySelector('[data-weight]').value||0}}).filter(e=>e.name);db.routines[name]=draft;save();closeModal();renderRoutines();toast('Rutina actualizada')};
}
$('newRoutine').onclick=()=>{const name=prompt('Nombre de la nueva rutina:');if(!name?.trim())return;if(db.routines[name.trim()]){toast('Ya existe una rutina con ese nombre');return}db.routines[name.trim()]=[];save();renderRoutines();editRoutine(name.trim())};
function renderWeight(){const w=[...db.weights].sort((a,b)=>a.date.localeCompare(b.date));$('weightDate').value=today();drawChart($('weightChart'),w.map(x=>({label:x.date,value:+x.value})));const root=$('weightList');root.innerHTML='';[...w].reverse().forEach(x=>{const row=document.createElement('div');row.className='history-card';row.innerHTML=`<div><b>${fmtDate(x.date)}</b><small>Peso corporal</small></div><span class="value">${num(x.value)} kg</span><button class="mini-btn" aria-label="Eliminar">×</button>`;row.querySelector('button').onclick=()=>{if(confirm('¿Eliminar este registro de peso?')){db.weights=db.weights.filter(y=>y.id!==x.id);save();renderWeight();renderHome()}};root.append(row)});if(!w.length)root.innerHTML='<div class="empty">Todavía no hay registros de peso.</div>'}
$('addWeight').onclick=()=>{const value=+$('weightValue').value,date=$('weightDate').value;if(!(value>0&&value<500)||!date){toast('Introduce un peso y una fecha válidos');return}db.weights.push({id:crypto.randomUUID?.()||String(Date.now()),value,date});save();$('weightValue').value='';toast('Peso guardado');renderWeight();renderHome()};
function renderHistory(){const filter=$('historyFilter'),selected=filter.value;filter.innerHTML='<option value="all">Todas las rutinas</option>'+Object.keys(db.routines).map(n=>`<option value="${escAttr(n)}">${esc(n)}</option>`).join('');filter.value=[...filter.options].some(o=>o.value===selected)?selected:'all';filter.onchange=renderHistory;const list=[...db.workouts].filter(w=>filter.value==='all'||w.name===filter.value).sort((a,b)=>b.date.localeCompare(a.date));$('historyCount').textContent=`${list.length} sesiones`;$('historyList').innerHTML='';list.forEach(w=>{const c=document.createElement('div');c.className='history-card';c.innerHTML=`<div class="meta"><b>${esc(w.name)}</b><small>${fmtDate(w.date)} · ${w.durationSec!=null?formatDuration(w.durationSec)+' · ':''}${w.exercises.length} ejercicios · ${w.exercises.reduce((n,e)=>n+e.sets.length,0)} series</small></div><span class="value">${num(volume(w))} kg</span>`;c.onclick=()=>showWorkout(w);$('historyList').append(c)});if(!list.length)$('historyList').innerHTML='<div class="empty">No hay entrenamientos para mostrar.</div>'}
function showWorkout(w){let body=`<h2>${esc(w.name)}</h2><p class="muted">${fmtDate(w.date)} · ${w.durationSec!=null?'Duración '+formatDuration(w.durationSec)+' · ':''}Volumen ${num(volume(w))} kg</p>`+w.exercises.map(e=>`<div class="detail-exercise"><b>${esc(e.name)}</b><p class="muted tiny">${e.sets.map((s,i)=>`${s.completed?'<span class="history-set-done" aria-label="Serie realizada">✓</span> ':''}Serie ${i+1}: ${num(s.weight)} kg × ${s.reps}`).join('<br>')}</p>${e.note?`<p class="muted tiny">${esc(e.note)}</p>`:''}</div>`).join('')+`<div class="modal-actions"><button class="outline-btn" id="detailClose">Cerrar</button><button class="mini-btn" id="detailDelete">Eliminar sesión</button></div>`;showModal(body);$('detailClose').onclick=closeModal;$('detailDelete').onclick=()=>{if(confirm('¿Eliminar este entrenamiento?')){db.workouts=db.workouts.filter(x=>x.id!==w.id);save();closeModal();renderHistory();renderHome();toast('Entrenamiento eliminado')}}}
function renderStats(){const sets=allSets(),vol=sets.reduce((a,s)=>a+s.weight*s.reps,0),names=[...new Set(sets.map(s=>s.exercise))];$('totalWorkouts').textContent=db.workouts.length;$('totalSets').textContent=sets.length;$('totalVolume').textContent=num(vol)+' kg';$('exerciseCount').textContent=names.length;
 const rec=records(),root=$('recordsList');root.innerHTML='';Object.entries(rec).sort((a,b)=>b[1]-a[1]).forEach(([n,v])=>{const d=document.createElement('div');d.className='history-card';d.innerHTML=`<div><b>${esc(n)}</b><small>Mayor carga registrada</small></div><span class="value">${num(v)} kg</span>`;root.append(d)});if(!Object.keys(rec).length)root.innerHTML='<div class="empty">Los récords aparecerán cuando guardes entrenamientos.</div>';
 const sel=$('exerciseSelect'),old=sel.value;sel.innerHTML=names.map(n=>`<option value="${escAttr(n)}">${esc(n)}</option>`).join('');if(names.includes(old))sel.value=old;sel.onchange=renderExerciseChart;renderExerciseChart();
 const sums=Object.keys(db.routines).map(n=>({name:n,vol:db.workouts.filter(w=>w.name===n).reduce((a,w)=>a+volume(w),0)}));const max=Math.max(1,...sums.map(x=>x.vol));$('routineVolumes').innerHTML=sums.map(x=>`<div class="bar-row"><div class="bar-label"><b>${esc(x.name)}</b><span>${num(x.vol)} kg</span></div><div class="bar-track"><div class="bar-fill" style="width:${x.vol/max*100}%"></div></div></div>`).join('');
}
function renderExerciseChart(){const name=$('exerciseSelect').value,points=[];db.workouts.slice().sort((a,b)=>a.date.localeCompare(b.date)).forEach(w=>w.exercises.filter(e=>e.name===name).forEach(e=>points.push({label:w.date,value:Math.max(0,...e.sets.map(s=>+s.weight||0))})));drawChart($('exerciseChart'),points);$('exerciseSummary').textContent=points.length?`Mejor carga registrada: ${num(Math.max(...points.map(p=>p.value)))} kg · ${points.length} sesiones`:'Selecciona un ejercicio con registros.'}
function drawChart(canvas,points){const ctx=canvas.getContext('2d'),rect=canvas.getBoundingClientRect(),dpr=devicePixelRatio||1,W=rect.width||300,H=canvas.getAttribute('height')*1;canvas.width=W*dpr;canvas.height=H*dpr;ctx.scale(dpr,dpr);ctx.clearRect(0,0,W,H);if(!points.length){ctx.fillStyle='#9296a1';ctx.font='12px sans-serif';ctx.fillText('Todavía no hay datos suficientes',12,H/2);return}const vals=points.map(p=>p.value),min=Math.min(...vals)-.5,max=Math.max(...vals)+.5,pad=28;ctx.strokeStyle='#30333b';for(let i=0;i<4;i++){const y=pad+i*(H-pad*2)/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-pad,y);ctx.stroke()}const pts=points.map((p,i)=>({x:points.length===1?W/2:pad+i*(W-pad*2)/(points.length-1),y:H-pad-(p.value-min)/(max-min||1)*(H-pad*2)}));ctx.strokeStyle='#d7ff64';ctx.lineWidth=2.5;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();pts.forEach(p=>{ctx.fillStyle='#d7ff64';ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);ctx.fill()});ctx.fillStyle='#9296a1';ctx.font='10px sans-serif';ctx.fillText(num(max),3,13);ctx.fillText(num(min),3,H-5)}
function showModal(html){$('modal').innerHTML=html;$('modalBackdrop').classList.add('open')}function closeModal(){$('modalBackdrop').classList.remove('open')}$('modalBackdrop').onclick=e=>{if(e.target===$('modalBackdrop'))closeModal()};
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function escAttr(s){return esc(s)}
function exportData(){const blob=new Blob([JSON.stringify({version:2,exportedAt:new Date().toISOString(),...db},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='gym-tracker-backup-'+today()+'.json';a.click();URL.revokeObjectURL(url);toast('Copia de seguridad descargada')}
$('exportData').onclick=exportData;$('importTrigger').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const imported=JSON.parse(await file.text());if(!Array.isArray(imported.weights)||!Array.isArray(imported.workouts))throw Error('Formato no válido');const merge=(a,b)=>{const map=new Map(a.map(x=>[String(x.id),x]));b.forEach(x=>map.set(String(x.id),x));return [...map.values()]};db.weights=merge(db.weights,imported.weights);db.workouts=merge(db.workouts,imported.workouts);db.routines={...db.routines,...(imported.routines||{})};save();toast('Copia restaurada');openView('home')}catch(err){alert('No se pudo importar. Comprueba que sea una copia JSON de Gym Tracker.')}e.target.value=''};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
if(!restoreActiveSession())renderHome();

