const app = document.querySelector('#app');
const detail = document.querySelector('#detail');
const storageKey = "brava-v1";
const defaults = {profile:null, workouts:[], meals:[], checkins:[], sets:[], session:null, theme:"olivo", daily:null, postponed:null, shopping:[]};
let state;
try { state = {...structuredClone(defaults),...JSON.parse(localStorage.getItem(storageKey))}; }
catch { state = structuredClone(defaults); }
let nutritionTab = 'recipes';
let pantryOnly = false;
let setupStep = 0;
let draft;
let motionPlaying = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let recipeStep = -1;
let pantryView = 'selected';
let exerciseLimit = 12;
const themes = [['olivo','Verde olivo'],['navy','Navy'],['burgundy','Burgundy'],['terracota','Terracota']];
const focusGroups = [['equilibrio','Cuerpo completo'],['Piernas','Piernas y glúteos'],['Empuje','Pecho y hombros'],['Tirón','Espalda'],['Centro','Abdomen y estabilidad'],['Brazos','Brazos']];
const approaches = [['auto','Que BRAVA lo decida'],['completo','Cuerpo completo'],['dividido','Dividido por zonas']];
const efforts = [['gradual','Gradual'],['moderado','Moderado']];
const sessionTimes = [[15,'15 minutos'],[30,'30 minutos'],[45,'45 minutos'],[60,'60 minutos']];
const stages = 12;
const goals = [['constancia','Crear constancia'],['fuerza','Ganar fuerza'],['musculo','Ganar músculo'],['resistencia','Moverme más']];
const levels = [['inicio','Estoy empezando'],['medio','Ya entreno'],['avanzado','Tengo experiencia']];
const places = [['casa','Solo peso corporal'],['mancuernas','Mancuernas'],['gym','Gimnasio completo']];
const conditions = [['normal','Con energía habitual'],['suave','Prefiero una sesión suave'],['dolor','Tengo dolor que limita el movimiento']];
const diets = [['todas','Todas las recetas'],['vegetariana','Vegetarianas']];
const defaultsProfile = {name:'',level:'inicio',goal:'constancia',days:3,minutes:30,place:'casa',condition:'normal',diet:'todas',pantry:[],avoid:[],bench:'si',focus:'equilibrio',approach:'auto',effort:'gradual'};
const labelFor = (options,key) => options.find(([value])=>value===key)?.[1] || '';
const profileData = () => ({...structuredClone(defaultsProfile),...state.profile});
const esc = value => String(value ?? '').replace(/[&<>"']/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
const today = (date = new Date()) => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
const dateLabel = day => new Intl.DateTimeFormat('es-CR',{day:'numeric',month:'short'}).format(new Date(day+'T12:00:00'));
const empty = message => '<p class="empty">'+message+'</p>';
const heading = (title,description) => '<h1>'+title+'</h1><p>'+description+'</p>';
const metrics = (value,label) => '<div class="card metric"><strong>'+value+'</strong><small>'+label+'</small></div>';
const card = (title,meta,kind,index,photo) => '<button class="card" data-open="'+kind+'" data-id="'+index+'">'+image(photo,'catalog-image')+'<strong>'+title+'</strong><small>'+meta+'</small></button>';
const image = (photo,css='') => {
  if(!photo) return '';
  const alt = css === 'catalog-image' ? '' : esc(photo.alt);
  if(!photo.tile) return '<img class="'+css+'" src="'+esc(photo.src)+'" alt="'+alt+'" loading="lazy">';
  const {column,row,columns,rows,width,height} = photo.tile;
  const layout = 'aspect-ratio:'+width+'/'+height+';--tile-x:'+(-column*100)+'%;--tile-y:'+(-row*100)+'%;--sheet-width:'+(columns*100)+'%;--sheet-height:'+(rows*100)+'%';
  return '<span class="photo-tile '+css+'" style="'+layout+'"><img src="'+esc(photo.src)+'" alt="'+alt+'" loading="lazy" decoding="async"></span>';
};
const select = (name,label,options,value) => '<label>'+label+'<select name="'+name+'">'+options.map(([key,text])=>'<option value="'+key+'" '+(String(value)===String(key)?'selected':'')+'>'+text+'</option>').join('')+'</select></label>';
const foodMatch = recipe => recipe.ingredients.filter(([name])=>state.profile?.pantry.includes(name)).length;
const foodAllowed = recipe => (state.profile?.diet!=='vegetariana'||recipe.vegetarian) && !recipe.ingredients.some(([name])=>state.profile?.avoid.includes(name));
const recommended = () => recipes.filter(foodAllowed).sort((a,b)=>foodMatch(b)-foodMatch(a));
function save(){
  try {localStorage.setItem(storageKey,JSON.stringify(state));return true;}
  catch {alert('El navegador no pudo guardar tus cambios. Los datos siguen disponibles mientras mantenés abierta la app.');return false;}
}
function options(name, choices, value) {
  return '<div class="choices">'+choices.map(([key,label])=>'<label class="choice"><input type="radio" name="'+name+'" value="'+key+'" '+(String(key)===String(value)?'checked':'')+' required><span>'+label+'</span></label>').join('')+'</div>';
}
function setup(){
  draft ??= profileData();
  const screens = [
    ['¿Cómo te llamás?','Personalizá tu espacio con el nombre que preferís.','<label>Nombre <input name="name" maxlength="36" autocomplete="given-name" placeholder="Tu nombre" value="'+esc(draft.name)+'"></label>'],
    ['¿Qué querés lograr?','Usamos tu objetivo para ordenar los ejercicios y ajustar las repeticiones.',options('goal',goals,draft.goal)],
    ['¿Cuánta experiencia tenés?','Esto cambia la selección de ejercicios y la cantidad de series.',options('level',levels,draft.level)],
    ['¿Cómo te sentís para entrenar?','Podés cambiarlo después en tu check-in diario.',options('condition',conditions,draft.condition)],
    ['¿Con qué equipo entrenás?','Tu rutina usa únicamente el equipo de tu configuración.',options('place',places,draft.place)],
    ['¿Tenés un banco de ejercicio?','Ayuda a elegir variantes cuando entrenás con mancuernas.',options('bench',[['si','Sí, tengo un banco'],['no','No tengo banco']],draft.bench)],
    ['¿Cuántos días podés entrenar?','Esta será tu meta semanal de sesiones.',options('days',[[1,'1 día'],[2,'2 días'],[3,'3 días'],[4,'4 días'],[5,'5 días']],draft.days)],
    ['¿Cuánto tiempo tenés por sesión?','Adaptamos la cantidad de ejercicios a tu disponibilidad.',options('minutes',sessionTimes,draft.minutes)],
    ['¿Qué grupo querés priorizar?','Le damos prioridad dentro de una rutina que también cubre otros grupos.',options('focus',focusGroups,draft.focus)],
    ['¿Cómo preferís repartir tu rutina?','Podés trabajar cuerpo completo o alternar zonas.',options('approach',approaches,draft.approach)],
    ['¿A qué ritmo querés empezar?','El ritmo gradual propone menos series.',options('effort',efforts,draft.effort)],
    ['¿Qué preferís cocinar?','Podés agregar y excluir ingredientes desde tu perfil.',options('diet',diets,draft.diet)]
  ];
  const [title,subtitle,fields] = screens[setupStep];
  app.innerHTML = '<div class="setup"><div class="setup-top">'+(setupStep?'<button class="text-button" data-action="setup-back">‹ Atrás</button>':'<a class="text-button" href="#'+(state.profile?'perfil':'hoy')+'">‹ Volver</a>')+'<small>Paso '+(setupStep+1)+' de '+stages+'</small></div>'+
    '<progress class="setup-progress" max="'+stages+'" value="'+(setupStep+1)+'" aria-label="Avance del cuestionario"></progress>'+heading(title,subtitle)+
    '<form class="section" id="setup-form">'+fields+'<button class="full" type="submit">'+(setupStep===stages-1?'Guardar mi plan':'Continuar')+'</button></form></div>';
}
function appearance(){
  return '<section class="panel"><h2>Apariencia</h2><div class="theme-options">'+themes.map(([id,name])=>'<button class="theme-option" data-action="theme" data-id="'+id+'" aria-pressed="'+(state.theme===id)+'"><span class="theme-swatch" data-color="'+id+'"></span>'+name+'</button>').join('')+'</div></section>';
}
function applyTheme(){
  document.body.dataset.theme=state.theme;
  const meta=document.querySelector('meta[name="theme-color"]');
  meta.content=getComputedStyle(document.body).getPropertyValue('--paper').trim();
}
function profile(){
  if(!state.profile){setup();return;}
  const p = profileData();
  app.innerHTML = '<div class="profile-head"><span class="avatar large">'+esc((p.name||'B').charAt(0).toUpperCase())+'</span>'+heading(esc(p.name||'Tu perfil'),'Tu plan se adapta cuando actualizás estas preferencias.')+'</div>'+
    '<section class="panel"><h2>Entrenamiento</h2><dl class="profile-list"><div><dt>Objetivo</dt><dd>'+labelFor(goals,p.goal)+'</dd></div><div><dt>Experiencia</dt><dd>'+labelFor(levels,p.level)+'</dd></div><div><dt>Equipo</dt><dd>'+labelFor(places,p.place)+'</dd></div><div><dt>Disponibilidad</dt><dd>'+Number(p.days)+' días · '+Number(p.minutes)+' min</dd></div><div><dt>Estado de hoy</dt><dd>'+labelFor(conditions,dailyProfile().condition)+'</dd></div><div><dt>Prioridad</dt><dd>'+labelFor(focusGroups,p.focus)+'</dd></div><div><dt>Distribución</dt><dd>'+labelFor(approaches,p.approach)+'</dd></div></dl><a class="button secondary full" href="#configurar">Editar mi plan</a></section>'+
    '<section class="panel"><h2>Alimentación</h2><dl class="profile-list"><div><dt>Preferencia</dt><dd>'+labelFor(diets,p.diet)+'</dd></div><div><dt>Despensa</dt><dd>'+p.pantry.length+' ingredientes</dd></div><div><dt>Exclusiones</dt><dd>'+p.avoid.length+' ingredientes</dd></div></dl><div class="toolbar"><a class="button secondary" href="#despensa">Editar despensa</a><a class="button secondary" href="#exclusiones">Editar exclusiones</a></div></section>'+appearance()+'<section class="panel"><h2>Reiniciar BRAVA</h2><p>Borra el perfil, la despensa, las compras, el tema y el historial guardado en este dispositivo.</p><button class="danger section" data-action="reset">Reiniciar todo</button></section>';
}
function dailyProfile(){
  const p=profileData();
  const daily=state.daily?.date===today()?state.daily:null;
  if(!daily) return p;
  return {...p,condition:daily.condition,minutes:daily.minutes,place:daily.place};
}
function dailyCheck(){
  const p=dailyProfile();
  app.innerHTML=heading('¿Cómo estás hoy?','Ajustá esta sesión sin cambiar tu plan habitual.')+
    '<form class="panel section" id="daily-form">'+select('condition','Energía y movimiento',conditions,p.condition)+select('minutes','Tiempo disponible',sessionTimes,p.minutes)+select('place','Equipo de hoy',places,p.place)+'<button class="full">Actualizar sesión de hoy</button></form>';
}
function mealPlan(){
  const list=recommended();
  const breakfast=list.find(r=>r.breakfast);
  const main=list.filter(r=>!r.breakfast);
  const lunch=main[0];
  const alternatives=main.slice(1);
  const dinner=alternatives.find(r=>foodMatch(r)===foodMatch(alternatives[0])&&r.ingredients[1][0]!==lunch.ingredients[1][0])||alternatives[0];
  return [['Desayuno',breakfast],['Almuerzo',lunch],['Cena',dinner]];
}
function mealCards(){
  return '<div class="meal-stack">'+mealPlan().map(([label,recipe])=>'<div class="meal-slot"><h3>'+label+'</h3>'+
    (recipe?'<button class="card meal-row" data-open="recipe" data-id="'+recipe.id+'">'+image(recipe.photo,'catalog-image')+'<span><strong>'+esc(recipe.name)+'</strong><small>'+foodMatch(recipe)+' de '+recipe.ingredients.length+' ingredientes en casa</small></span></button>':empty('No hay una opción que coincida con tus preferencias.'))+'</div>').join('')+'</div>';
}
function home(){
  if(!state.profile){
    app.innerHTML = heading('Tu salud, a tu ritmo','Armá un plan con tu tiempo, tu equipo y lo que tenés en casa.')+'<section class="hero"><img src="hero-home.webp" alt="Mujer con una mancuerna en un gimnasio en casa"><div class="hero-copy"><h2>Tu punto de partida</h2><a class="button full" href="#configurar">Crear mi plan</a></div></section>';
    return;
  }
  const p=dailyProfile();
  const trend=weeklyHighlight();
  app.innerHTML = heading('Tu plan de hoy',labelFor(goals,p.goal)+' · '+p.days+' días por semana')+
    '<section class="panel daily-card"><div><h2>Check-in de hoy</h2><p>'+labelFor(conditions,p.condition)+' · '+p.minutes+' min</p></div><a class="button secondary" href="#hoy-checkin">'+(state.daily?.date===today()?'Ajustar':'Responder')+'</a></section>'+
    sessionHero(p)+'<section><h2>¿Por qué este plan?</h2><p>'+labelFor(levels,p.level)+' · '+labelFor(places,p.place)+' · '+labelFor(focusGroups,p.focus)+'. La selección toma en cuenta los músculos que entrenaste esta semana.</p></section>'+
    '<section class="section-line"><div class="heading"><h2>Comidas de hoy</h2><a class="text-button" href="#despensa">Mi despensa ›</a></div>'+mealCards()+'<button class="secondary full section" data-action="shop-day">Agregar faltantes del día a compras</button></section>'+
    '<section><div class="heading"><h2>Tu semana</h2><a class="text-button" href="#progreso">Ver progreso ›</a></div>'+weeklySummary()+(trend?'<p class="callout">'+esc(trend)+'</p>':'')+'</section>';
}
function sessionHero(p){
  if(p.condition==='dolor') return empty('Tu sesión automática está en pausa por el dolor que reportaste. Podés actualizar cómo te sentís en tu perfil.');
  if(state.postponed===today()) return '<section class="panel"><h2>Sesión para mañana</h2><p>Tu rutina queda disponible cuando quieras retomarla.</p><button class="secondary section" data-action="resume-today">Entrenar hoy</button></section>';
  const list=state.session?.items||workoutPlan(p);
  const context=state.session?'Sesión guardada en curso':Number(p.minutes)+' min disponibles';
  return '<section class="hero"><img src="hero-home.webp" alt="Mujer con una mancuerna en un gimnasio en casa"><div class="hero-copy"><h2>'+ (p.condition==='suave'?'Sesión suave':p.goal==='resistencia'?'Movete a tu ritmo':p.place==='gym'?'Fuerza en el gimnasio':'Fuerza en casa')+'</h2><p>'+context+' · '+list.length+' ejercicios</p><button class="full" data-action="start-session">'+(state.session?'Retomar sesión':'Empezar sesión')+'</button><button class="postpone" data-action="postpone">Pasar a mañana</button></div></section>';
}
function weekSets(){
  const start = new Date();
  start.setDate(start.getDate()-((start.getDay()+6)%7));
  return state.sets.filter(entry=>entry.date>=today(start)&&entry.date<=today());
}
function weekWorkouts(){
  const start = new Date();
  start.setDate(start.getDate()-((start.getDay()+6)%7));
  return state.workouts.filter(entry=>entry.date>=today(start)&&entry.date<=today()).length;
}
function effortByMuscle(){
  const counts=new Map();
  for(const entry of weekSets()){
    const muscle=exercises[entry.id]?.muscle;
    if(muscle) counts.set(muscle,(counts.get(muscle)||0)+1);
  }
  return counts;
}
function weeklySummary(){
  const sets=weekSets();
  const groups=effortByMuscle();
  const target=state.profile?.days;
  return '<div class="stats">'+metrics(weekWorkouts()+(target?' / '+Number(target):''),'sesiones')+metrics(sets.length,'series esta semana')+metrics(groups.size,'grupos trabajados')+'</div>';
}
function recentSets(id){
  return state.sets.filter(entry=>entry.id===id).slice().sort((a,b)=>b.date.localeCompare(a.date)||(b.time||0)-(a.time||0));
}
function compareSets(id){
  const records=recentSets(id);
  const last=records[0];
  const prior=last&&records.find(entry=>entry.date<last.date&&(entry.unit||'rep.')===(last.unit||'rep.')&&entry.weight===last.weight);
  const sameReps=last&&last.unit!=='s'&&records.find(entry=>entry.date<last.date&&entry.unit!=='s'&&entry.reps===last.reps);
  return {last,prior,sameReps};
}
function weeklyHighlight(){
  const latest=[...new Set(weekSets().map(entry=>entry.id))].reverse();
  for(const id of latest){
    const {last,prior,sameReps}=compareSets(id);
    if(prior&&last.reps>prior.reps) return exercises[id].name+': '+(last.reps-prior.reps)+' '+(last.unit==='s'?'segundos':'repeticiones')+' más con el mismo peso que en el registro anterior comparable.';
    if(sameReps&&last.weight>sameReps.weight) return exercises[id].name+': '+Number((last.weight-sameReps.weight).toFixed(2))+' kg más con las mismas repeticiones que en el registro anterior comparable.';
  }
  return '';
}
function lastPerformance(id){
  const {last,prior}=compareSets(id);
  if(!last) return '<p class="callout">Tu primera serie quedará como punto de partida.</p>';
  const unit=last.unit==='s'?'s':'rep.';
  return '<p class="callout">Último registro · '+last.reps+' '+unit+' · '+last.weight+' kg'+(prior?' · Antes: '+prior.reps+' '+unit+' con el mismo peso':'')+'</p>';
}
function training(){
  const p = state.profile&&dailyProfile();
  const muscles=[...new Set(exercises.map(item=>item.muscle))].sort((a,b)=>a.localeCompare(b,'es'));
  exerciseLimit=12;
  app.innerHTML = heading('Entrená','Revisá tu sesión o buscá un movimiento por grupo muscular.')+
    '<section><div class="heading"><h2>Tu sesión</h2></div>'+plan(p)+'</section>'+
    '<section><h2>Explorar ejercicios</h2><div class="controls"><select id="group" aria-label="Grupo muscular"><option value="">Elegí un grupo muscular</option>'+muscles.map(name=>'<option>'+esc(name)+'</option>').join('')+'</select><input type="search" id="query" placeholder="Buscar por nombre" aria-label="Buscar ejercicios"></div><div id="results"></div></section>';
  exerciseResults();
}
function workoutPlan(p){
  const split = p.goal!=='resistencia'&&p.condition!=='suave'&&(p.approach==='dividido'||(p.approach==='auto'&&Number(p.days)>=4));
  const focus=p.focus;
  const lower = ['Piernas','Centro','Cardio'];
  const upper = ['Empuje','Tirón','Brazos','Centro'];
  const startLower = !upper.includes(focus)||focus==='Centro';
  const lowerToday=(weekWorkouts()%2===0)===startLower;
  const preferred = p.goal==='resistencia'?['Cardio','Piernas','Centro','Empuje','Tirón','Brazos']
    :split?(lowerToday?lower:upper):['Piernas','Empuje','Tirón','Centro','Brazos','Cardio'];
  const categories=preferred.includes(focus)?[focus,...preferred.filter(group=>group!==focus)]:preferred;
  const available = exercises.filter(item=>p.place==='gym'||item.equipment==='Sin equipo'||(p.place==='mancuernas'&&['Mancuernas','Banco'].includes(item.equipment)&&
    (p.bench!=='no'||(item.equipment!=='Banco'&&!item.steps.some(step=>/\bbanco\b/i.test(step))))));
  const approachable = available.filter(item=>['Sin equipo','Mancuernas','Banco','Máquina','Polea'].includes(item.equipment));
  const pool = p.level==='inicio'||p.condition==='suave'?approachable:available;
  const muscles=effortByMuscle();
  const offset=weekWorkouts();
  const ordered=pool.map((_,index)=>pool[(index+offset)%pool.length])
    .sort((a,b)=>(muscles.get(a.muscle)||0)-(muscles.get(b.muscle)||0));
  const limit=p.condition==='suave'?2:Number(p.minutes)<=15?2:Math.min(6,2+Math.floor(Number(p.minutes)/15));
  const chosen=categories.map(group=>ordered.find(item=>item.category===group)).filter(Boolean);
  const eligible=ordered.filter(item=>categories.includes(item.category)&&!chosen.includes(item));
  return [...chosen,...eligible].slice(0,limit);
}
function prescription(item,p){
  const count = p.condition==='suave'||p.level==='inicio'||p.effort==='gradual'?2:p.level==='avanzado'&&p.goal==='musculo'?4:3;
  if(item.category==='Cardio') return {sets:1,reps:180,unit:'s'};
  if(/^(Plancha|Sentadilla en pared|Marcha)/.test(item.name)) return {sets:count,reps:25,unit:'s'};
  return {sets:count,reps:p.goal==='fuerza'&&p.level!=='inicio'?6:10,unit:'rep.'};
}
function plan(p){
  if(!p) return '<a href="#configurar" class="button secondary">Personalizar mi sesión</a>';
  if(p.condition==='dolor'||state.postponed===today()) return sessionHero(p);
  const entries = state.session?.items || workoutPlan(p).map(item=>({id:item.id,...prescription(item,p)}));
  return sessionHero(p)+'<ol class="routine">'+entries.map(({id,sets,reps,unit},index)=>{
    const item=exercises[id];
    return '<li><button class="card" data-open="exercise" data-id="'+id+'"><span class="routine-index">'+(index+1)+'</span><span><strong>'+esc(item.name)+'</strong><small>'+sets+' × '+reps+' '+unit+'</small></span><span aria-hidden="true">›</span></button></li>';
  }).join('')+'</ol>';
}
function session(){
  const active = state.session;
  if(dailyProfile().condition==='dolor'||!active){location.hash='#entrenar';return;}
  const entry = active.items[active.index];
  if(!entry){
    app.innerHTML = heading('Sesión lista',active.recorded?'Guardá la sesión para verla en tu progreso.':'No registraste series en esta sesión.')+'<section><button class="full" data-action="finish-session">'+(active.recorded?'Guardar sesión':'Volver a progreso')+'</button></section>';
    return;
  }
  const item = exercises[entry.id];
  app.innerHTML = '<div class="setup-top"><a class="text-button" href="#entrenar">‹ Mi sesión</a><small>Ejercicio '+(active.index+1)+' de '+active.items.length+'</small></div>'+heading(item.name,entry.sets+' '+(entry.sets===1?'serie':'series')+' · '+entry.reps+' '+entry.unit)+
    motionGuide(item)+lastPerformance(item.id)+seriesForm(item.id,entry,active.set+1)+'<div class="toolbar session-tools"><button class="secondary" data-action="next-exercise">Saltar ejercicio</button><button class="text-button" data-action="end-session">Cerrar sesión</button></div>';
}
function motionGuide(item){
  const labels=['Inicio','Movimiento','Final'];
  const gif='photos/motion/exercise-'+item.id+'.gif';
  return '<section class="movement" aria-label="Guía de técnica"><div class="motion-preview">'+
    (motionPlaying?'<img class="motion-gif" src="'+gif+'" alt="'+esc('Demostración de '+item.name)+'" width="232" height="202" decoding="async">':image(item.photos[0],'movement-image'))+
    '</div><div class="motion-controls"><button class="secondary" data-action="toggle-motion" data-id="'+item.id+'">'+(motionPlaying?'Pausar animación':'Reproducir animación')+'</button></div>'+
    '<ol class="motion-steps">'+item.steps.map((step,index)=>'<li><strong>'+labels[index]+'</strong><span>'+esc(step)+'</span></li>').join('')+'</ol></section>';
}
function seriesForm(id,entry={},number){
  const timed=entry.unit==='s';
  return '<form class="section panel" id="set-form" data-id="'+id+'" data-unit="'+(timed?'s':'rep.')+'"><h2>'+(number?'Serie '+number:'Registrar serie')+'</h2><div class="form-columns"><label>'+(timed?'Duración (s)':'Repeticiones')+'<input name="reps" type="number" inputmode="numeric" min="1" max="3600" value="'+(entry.reps||'')+'" required></label><label>Peso adicional (kg)<input name="weight" type="number" inputmode="decimal" min="0" max="1000" step="0.01" placeholder="0"></label></div><button class="full">Registrar serie</button></form>';
}
function exerciseResults(){
  const term = normalize(document.querySelector('#query').value.trim());
  const group = document.querySelector('#group').value;
  const results=document.querySelector('#results');
  if(!group&&!term){results.innerHTML=empty('Elegí un grupo muscular para ver sus ejercicios.');return;}
  const items = exercises.filter(item=>(!group||item.muscle===group)&&normalize([item.name,item.muscle,item.equipment].join(' ')).includes(term));
  results.innerHTML = items.length?'<p class="list-count">'+items.length+' ejercicios</p><div class="history">'+items.slice(0,exerciseLimit).map(item=>card(esc(item.name),esc(item.muscle+' · '+item.equipment),'exercise',item.id)).join('')+'</div>'+
    (items.length>exerciseLimit?'<button class="secondary section" data-action="more-exercises">Mostrar más</button>':''):empty('No hay ejercicios con esos filtros.');
}
function nutrition(){
  app.innerHTML = heading('Recetas para vos','Primero te mostramos las recetas con más ingredientes de tu despensa.')+
    '<div class="controls"><button class="chip" data-tab="recipes" aria-pressed="'+(nutritionTab==='recipes')+'">Recetas</button><button class="chip" data-tab="foods" aria-pressed="'+(nutritionTab==='foods')+'">Alimentos</button><a class="chip" href="#despensa">Mi despensa ›</a></div>'+
    '<div class="controls"><input type="search" id="query" aria-label="Buscar en nutrición" placeholder="Buscar '+(nutritionTab==='recipes'?'recetas o ingredientes':'alimentos')+'">'+
    (nutritionTab==='recipes'?'<button class="chip" data-action="pantry" aria-pressed="'+pantryOnly+'">Tengo todo</button>':'')+'</div><div id="results"></div>';
  nutritionResults();
}
function nutritionResults(){
  const term = normalize(document.querySelector('#query').value);
  const list = nutritionTab==='recipes'
    ?recommended().filter(r=>(!pantryOnly||foodMatch(r)===r.ingredients.length)&&normalize(r.name+' '+r.ingredients.map(([name])=>name).join(' ')).includes(term))
    :foods.filter(f=>normalize(f.name+' '+f.category).includes(term));
  document.querySelector('#results').innerHTML = '<p class="list-count">'+list.length+(nutritionTab==='recipes'?' recetas':' alimentos')+'</p><div class="grid">'+list.map(item=>nutritionTab==='recipes'?card(item.name,foodMatch(item)+' de '+item.ingredients.length+' en casa','recipe',item.id,item.photo):card(item.name,item.category,'food',foods.indexOf(item),item.photo)).join('')+'</div>'+(!list.length?empty('No encontramos coincidencias. Revisá la búsqueda o actualizá tu despensa.'):'');
}
function pantryScreen(exclusions=false){
  const p = state.profile;
  if(!p){app.innerHTML=heading('Tu despensa','Creá tu perfil para guardar lo que tenés en casa.')+'<a class="button section" href="#configurar">Crear mi perfil</a>';return;}
  app.innerHTML = heading(exclusions?'Ingredientes excluidos':'Tu despensa',exclusions?'Las recetas con estos ingredientes quedan fuera de tus recomendaciones.':'Agregá ingredientes con un toque. Las recetas se actualizan al instante.')+
    '<div class="controls"><input type="search" id="pantry-query" placeholder="Buscar un ingrediente" aria-label="Buscar ingrediente"><select id="pantry-category" aria-label="Categoría de ingrediente"><option value="">Todas las categorías</option>'+Object.keys(foodGroups).map(category=>'<option>'+esc(category)+'</option>').join('')+'</select></div>'+
    (exclusions?'':'<div class="toolbar"><button class="chip" data-action="pantry-view" data-id="selected" aria-pressed="'+(pantryView==='selected')+'">En casa <span id="pantry-count">'+p.pantry.length+'</span></button><button class="chip" data-action="pantry-view" data-id="all" aria-pressed="'+(pantryView==='all')+'">Agregar ingredientes</button><a class="chip" href="#compras">Compras</a><a class="chip" href="#aspecto">Apariencia</a></div>')+
    '<div class="section" id="pantry-results"></div><div class="section"><a class="button full" href="#nutricion">Ver recetas'+(exclusions?'':' con mi despensa')+'</a></div>';
  pantryResults(exclusions);
}
function pantryResults(exclusions){
  const term=normalize(document.querySelector('#pantry-query').value.trim());
  const category=document.querySelector('#pantry-category').value;
  const key=exclusions?'avoid':'pantry';
  const selected=state.profile[key];
  if(!exclusions) document.querySelector('#pantry-count').textContent=selected.length;
  const list=foods.filter(item=>(exclusions||term||category||pantryView==='all'||selected.includes(item.name))&&
    (!category||item.category===category)&&normalize(item.name).includes(term));
  document.querySelector('#pantry-results').innerHTML=list.length?'<div class="pantry-list">'+list.map(item=>{
    const checked=selected.includes(item.name);
    return '<button class="card ingredient-row" data-action="ingredient" data-id="'+foods.indexOf(item)+'" aria-pressed="'+checked+'">'+image(item.photo,'catalog-image')+'<span><strong>'+esc(item.name)+'</strong><small>'+esc(item.category)+'</small></span><i aria-hidden="true">'+(checked?'✓':'+')+'</i></button>';
  }).join('')+'</div>':empty(term||category?'No hay ingredientes que coincidan.':'Tu despensa está vacía. Tocá Agregar ingredientes o buscá por nombre.');
}
function shoppingScreen(){
  app.innerHTML=heading('Lista de compras','Marcá lo que compraste para agregarlo a tu despensa.')+
    '<section class="pantry-list">'+(state.shopping.length?state.shopping.map(name=>'<div class="card shopping-row"><strong>'+esc(name)+'</strong><div class="toolbar"><button class="secondary" data-action="bought" data-id="'+foods.findIndex(f=>f.name===name)+'">Compré</button><button class="text-button" data-action="unshop" data-id="'+foods.findIndex(f=>f.name===name)+'">Quitar</button></div></div>').join(''):empty('Tu lista está vacía. Agregá faltantes desde Comidas de hoy o una receta.'))+'</section><a class="button secondary full section" href="#despensa">Volver a mi despensa</a>';
}
function addShopping(dishes){
  const owned=state.profile?.pantry||[];
  const excluded=state.profile?.avoid||[];
  const missing=dishes.flatMap(recipe=>recipe.ingredients.map(([name])=>name)).filter(name=>!owned.includes(name)&&!excluded.includes(name));
  state.shopping=[...new Set([...state.shopping,...missing])];
  save();
}
function muscleBreakdown(){
  const counts=[...effortByMuscle()].sort((a,b)=>b[1]-a[1]);
  return counts.length?'<div class="panel muscle-list">'+counts.map(([muscle,sets])=>'<div><span>'+esc(muscle)+'</span><strong>'+sets+' '+(sets===1?'serie':'series')+'</strong></div>').join('')+'</div>':empty('Tus grupos musculares aparecen cuando registrás series.');
}
function exerciseHistory(id){
  const list=recentSets(id).slice(0,6);
  return list.length?'<details class="section panel"><summary>Historial de este ejercicio</summary><ul class="ingredient-list">'+list.map(entry=>'<li><span>'+dateLabel(entry.date)+'</span><strong>'+entry.reps+' '+(entry.unit||'rep.')+' · '+entry.weight+' kg</strong></li>').join('')+'</ul></details>':'';
}
function openDetail(kind,id,keepScroll=false){
  const item = {exercise:exercises,recipe:recipes,food:foods}[kind]?.[id];
  if(!item) return;
  const previousScroll = keepScroll?detail.scrollTop:0;
  detail.dataset.kind=kind;
  detail.dataset.id=id;
  let content;
  if(kind==='exercise'){
    content = '<p>'+item.muscle+' · '+item.equipment+'</p>'+motionGuide(item)+lastPerformance(id)+seriesForm(id)+exerciseHistory(id);
  } else if(kind==='recipe'){
    const count=foodMatch(item);
    const owned=state.profile?.pantry||[];
    if(recipeStep>=0){
      content='<section><p class="match">Paso '+(recipeStep+1)+' de '+item.steps.length+'</p><h3>'+(item.breakfast?['Prepará los ingredientes','Armá el desayuno','Serví']:['Prepará la base','Hacé el relleno','Serví'])[recipeStep]+'</h3><p class="callout">'+esc(item.steps[recipeStep])+'</p><div class="toolbar">'+(recipeStep>0?'<button class="secondary" data-action="recipe-step" data-id="'+(recipeStep-1)+'">Atrás</button>':'')+
        (recipeStep<item.steps.length-1?'<button data-action="recipe-step" data-id="'+(recipeStep+1)+'">Siguiente paso</button>':'<button data-action="meal" data-id="'+id+'">Registrar comida</button>')+'</div></section>';
    }else{
      content=image(item.photo,'recipe-feature')+'<p class="match '+(count===item.ingredients.length?'matched':'')+'">'+count+' de '+item.ingredients.length+' ingredientes en casa</p><p>1 porción</p>'+
        '<section><h3>Ingredientes</h3><ul class="ingredient-list">'+item.ingredients.map(([name,amount])=>'<li><span>'+esc(name)+'<small>'+esc(amount)+'</small></span><span>'+ (owned.includes(name)?'✓ En casa':'Falta')+'</span></li>').join('')+
        '</ul><button class="full" data-action="recipe-step" data-id="0">Empezar a cocinar</button>'+(count<item.ingredients.length?'<button class="secondary full section" data-action="shop-recipe" data-id="'+id+'">Agregar faltantes a compras</button>':'')+'</section>';
    }
  } else {
    content = image(item.photo,'recipe-feature')+'<p>'+item.category+'</p>'+
      (state.profile?'<button class="section full" data-action="food" data-id="'+id+'">'+(state.profile.pantry.includes(item.name)?'Quitar de mi despensa':'Agregar a mi despensa')+'</button>':'<a class="button section" href="#configurar">Crear mi despensa</a>');
  }
  detail.innerHTML = '<div class="heading"><h2 id="dialog-title">'+esc(item.name)+'</h2><button class="secondary close" data-action="close" aria-label="Cerrar">✕</button></div>'+content+'<p class="notice" role="status"></p>';
  detail.setAttribute('aria-labelledby','dialog-title');
  if(!detail.open) detail.showModal();
  detail.scrollTop=previousScroll;
}
function offerPantryUpdate(recipe){
  const owned=recipe.ingredients.map(([name])=>name).filter(name=>state.profile?.pantry.includes(name));
  if(!owned.length) return;
  detail.querySelector('.notice').insertAdjacentHTML('afterend','<form id="meal-pantry-form" class="panel section"><h3>¿Se te acabó algún ingrediente?</h3>'+
    owned.map(name=>'<label class="inline-choice"><input type="checkbox" name="used" value="'+esc(name)+'"> '+esc(name)+'</label>').join('')+
    '<button class="secondary">Actualizar despensa</button></form>');
}
function progress(){
  const checkins = [...state.checkins].sort((a,b)=>a.date.localeCompare(b.date)).slice(-7);
  const values = checkins.map(entry=>entry.weight);
  const low = Math.min(...values)-1;
  const high = Math.max(...values)+1;
  const history = [
    ...state.workouts.map(entry=>({...entry,label:entry.exerciseCount===undefined?'Sesión completada':'Sesión de '+entry.exerciseCount+(entry.exerciseCount===1?' ejercicio':' ejercicios'),type:'workouts'})),
    ...state.meals.map(entry=>({...entry,label:recipes[entry.id].name,type:'meals'})),
    ...state.sets.map(entry=>({...entry,label:exercises[entry.id].name+' · '+entry.reps+' '+(entry.unit||'rep.')+' · '+entry.weight+' kg',type:'sets'})),
    ...state.checkins.map(entry=>({...entry,label:entry.weight+' kg registrados',type:'checkins'}))
  ].sort((a,b)=>b.date.localeCompare(a.date)||b.time-a.time);
  app.innerHTML = heading('Progreso','Revisá las sesiones, series y comidas que registraste.')+
    '<section><h2>Esta semana</h2>'+weeklySummary()+(weeklyHighlight()?'<p class="callout">'+esc(weeklyHighlight())+'</p>':'')+'</section><section><h2>Trabajo por músculo</h2>'+muscleBreakdown()+'</section>'+
    '<section><div class="heading"><h2>Peso corporal</h2></div><form id="checkin-form" class="card"><label>Fecha<input type="date" name="date" max="'+today()+'" value="'+today()+'" required></label><label>Peso (kg)<input type="number" name="weight" min="1" max="700" step="0.01" required></label><button>Guardar medición</button></form>'+
    (checkins.length?'<div class="month-chart" aria-label="Últimas mediciones">'+checkins.map(entry=>'<div class="chart-row"><span>'+dateLabel(entry.date)+'</span><meter min="'+low+'" max="'+high+'" value="'+entry.weight+'" aria-label="Peso el '+dateLabel(entry.date)+'"></meter><span>'+entry.weight+' kg</span></div>').join('')+'</div>':'')+'</section>'+
    '<section><h2>Historial</h2><div class="history section">'+(history.length?history.map(entry=>'<div class="card"><div><strong>'+entry.label+'</strong><small>'+dateLabel(entry.date)+'</small></div><button class="secondary" data-action="remove" data-type="'+entry.type+'" data-key="'+entry.key+'">Quitar</button></div>').join(''):empty('Acá aparecerán tus primeros registros.'))+'</div></section>';
}
function render(){
  const route = location.hash.slice(1);
  const screens = {perfil:profile, configurar:setup, entrenar:training, sesion:session, nutricion:nutrition, despensa:()=>pantryScreen(), exclusiones:()=>pantryScreen(true), progreso:progress, hoy:home, 'hoy-checkin':()=>state.profile?dailyCheck():setup(), compras:shoppingScreen, aspecto:()=>{app.innerHTML=heading('Tu estilo','Elegí el tema de BRAVA.')+appearance();}};
  const active = Object.hasOwn(screens,route)?route:state.profile?'hoy':'configurar';
  document.body.dataset.screen=active;
  applyTheme();
  document.querySelector('.avatar-link').textContent=(state.profile?.name||'B').charAt(0).toUpperCase();
  const tab=({despensa:'nutricion',exclusiones:'nutricion',sesion:'entrenar',compras:'nutricion',aspecto:'nutricion','hoy-checkin':'hoy'})[active]||active;
  document.querySelectorAll('nav a').forEach(link=>{
    if(link.hash==='#'+tab) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if(detail.open) detail.close();
  screens[active]();
}
function log(type, entry={}){
  state[type].push({date:today(),time:Date.now(),key:crypto.randomUUID?.() || Math.random().toString(36).slice(2),...entry});
  return save();
}
const onRoute = route => document.body.dataset.screen===route;
function advanceExercise(){
  state.session.index++;
  state.session.set=0;
  save();
  session();
  window.scrollTo(0,0);
}
document.addEventListener('error',event=>{
  if(!event.target.classList?.contains('motion-gif')) return;
  const guide=event.target.closest('.movement');
  if(!guide) return;
  const control=guide.querySelector('[data-action="toggle-motion"]');
  const item=exercises[Number(control.dataset.id)];
  guide.querySelector('.motion-preview').innerHTML=image(item.photos[0],'movement-image');
  control.textContent='Volver a cargar animación';
  control.dataset.retry='true';
},true);
document.addEventListener('click', event=>{
  const control = event.target.closest('button');
  if(!control) return;
  const {open,id,tab,action,type,key} = control.dataset;
  if(open){recipeStep=-1;openDetail(open,Number(id));}
  if(tab){nutritionTab=tab;nutrition();}
  if(action==='close') detail.close();
  if(action==='setup-back'){
    Object.assign(draft,Object.fromEntries(new FormData(document.querySelector('#setup-form'))));
    setupStep--;setup();
  }
  if(action==='theme'&&themes.some(([key])=>key===id)){
    state.theme=id;save();applyTheme();
    app.querySelectorAll('[data-action="theme"]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.id===id)));
  }
  if(action==='reset'&&confirm('¿Reiniciar BRAVA? Se borrarán tu perfil y todos tus registros de este dispositivo.')){
    try{localStorage.removeItem(storageKey);}
    catch{alert('No se pudo reiniciar BRAVA en este dispositivo.');return;}
    state=structuredClone(defaults);
    nutritionTab='recipes';pantryOnly=false;pantryView='selected';motionPlaying=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;recipeStep=-1;
    location.hash='#configurar';
  }
  if(action==='postpone'||action==='resume-today'){
    state.postponed=action==='postpone'?today():null;
    save();
    render();
  }
  if(action==='more-exercises'){exerciseLimit+=12;exerciseResults();}
  if(action==='shop-day'||action==='shop-recipe'){
    const dishes=action==='shop-day'?mealPlan().map(([,recipe])=>recipe).filter(Boolean):[recipes[Number(id)]];
    addShopping(dishes);
    location.hash='#compras';
  }
  if(action==='bought'||action==='unshop'){
    const name=foods[Number(id)].name;
    state.shopping=state.shopping.filter(item=>item!==name);
    if(action==='bought'&&state.profile&&!state.profile.pantry.includes(name)) state.profile.pantry.push(name);
    save();
    shoppingScreen();
  }
  if(action==='start-session'&&state.profile&&dailyProfile().condition!=='dolor'&&state.postponed!==today()){
    if(!state.session){
      const p=dailyProfile();
      state.session={items:workoutPlan(p).map(item=>({id:item.id,...prescription(item,p)})),index:0,set:0,recorded:0,exerciseIds:[]};
      save();
    }
    location.hash='#sesion';
  }
  if(action==='next-exercise'&&state.session) advanceExercise();
  if(action==='end-session'&&state.session){
    if(confirm('¿Cerrar la sesión? Las series registradas quedan en tu historial.')){
      state.session=null;save();location.hash='#entrenar';
    }
  }
  if(action==='finish-session'&&state.session){
    const active=state.session;
    state.session=null;
    if(active.recorded>0) log('workouts',{exerciseCount:active.exerciseIds?.length||0});
    else save();
    location.hash='#progreso';
  }
  if(action==='toggle-motion'){
    motionPlaying=Boolean(control.dataset.retry)||!motionPlaying;
    const guide=control.closest('.movement');
    guide.outerHTML=motionGuide(exercises[Number(id)]);
    (detail.open?detail:app).querySelector('[data-action="toggle-motion"]').focus({preventScroll:true});
  }
  if(action==='recipe-step'){
    recipeStep=Number(id);
    openDetail('recipe',Number(detail.dataset.id));
    detail.querySelector('h3').setAttribute('tabindex','-1');
    detail.querySelector('h3').focus();
  }
  if(action==='pantry'){
    pantryOnly=!pantryOnly;
    control.setAttribute('aria-pressed',String(pantryOnly));
    nutritionResults();
  }
  if(action==='pantry-view'){
    pantryView=id;
    document.querySelector('#pantry-query').value='';
    document.querySelector('#pantry-category').value='';
    app.querySelectorAll('[data-action="pantry-view"]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.id===id)));
    pantryResults(false);
  }
  if(action==='ingredient'||action==='food'){
    const name=foods[Number(id)].name;
    const property=onRoute('exclusiones')?'avoid':'pantry';
    const selected=state.profile[property];
    state.profile[property]=selected.includes(name)?selected.filter(value=>value!==name):[...selected,name];
    save();
    if(action==='food'){
      openDetail('food',Number(id),true);
      detail.querySelector('[data-action="food"]').focus({preventScroll:true});
    }else{
      const scrollY=window.scrollY;
      pantryResults(property==='avoid');
      (app.querySelector('[data-action="ingredient"][data-id="'+id+'"]')||app.querySelector('#pantry-query')).focus({preventScroll:true});
      window.scrollTo(0,scrollY);
    }
  }
  if(action==='meal'){
    control.disabled=true;
    if(log('meals',{id:Number(id)})){
      detail.querySelector('.notice').textContent='Comida registrada.';
      offerPantryUpdate(recipes[Number(id)]);
    }
  }
  if(action==='remove'){
    state[type]=state[type].filter(entry=>entry.key!==key);
    save();
    progress();
  }
});
document.addEventListener('input',event=>{
  if(event.target.id==='query'){
    if(onRoute('entrenar')){exerciseLimit=12;exerciseResults();}
    if(onRoute('nutricion')) nutritionResults();
  }
  if(event.target.id==='pantry-query') pantryResults(onRoute('exclusiones'));
});
document.addEventListener('change',event=>{
  if(event.target.id==='group'){exerciseLimit=12;exerciseResults();}
  if(event.target.id==='pantry-category') pantryResults(onRoute('exclusiones'));
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target;
  const data=new FormData(form);
  if(form.id==='daily-form'){
    const next={...Object.fromEntries(data),date:today()};
    if(state.session&&(state.session.recorded===0||next.place!==dailyProfile().place)) state.session=null;
    state.daily=next;
    save();
    location.hash='#hoy';
  }
  if(form.id==='meal-pantry-form'){
    const used=data.getAll('used');
    state.profile.pantry=state.profile.pantry.filter(name=>!used.includes(name));
    save();
    form.remove();
    detail.querySelector('.notice').textContent='Comida registrada y despensa actualizada.';
  }
  if(form.id==='setup-form'){
    Object.assign(draft,Object.fromEntries(data));
    if(setupStep<stages-1){
      setupStep++;setup();window.scrollTo(0,0);
      return;
    }
    const prior=state.profile;
    state.profile={...draft,name:String(draft.name).trim()};
    if(prior&&['goal','level','place','bench','condition','days','minutes','focus','approach','effort'].some(key=>String(prior[key])!==String(state.profile[key]))){
      if(state.session?.recorded===0) state.session=null;
      state.daily=null;
    }
    save();
    draft=null;
    setupStep=0;
    location.hash='#hoy';
  }
  if(form.id==='set-form'){
    const set={id:Number(form.dataset.id),reps:Number(data.get('reps')),weight:Number(data.get('weight')),unit:form.dataset.unit};
    if(onRoute('sesion')&&!detail.open){
      const active=state.session;
      const entry=active.items[active.index];
      active.set++;
      active.recorded++;
      active.exerciseIds=[...new Set([...(active.exerciseIds||[]),set.id])];
      log('sets',set);
      if(active.set>=entry.sets) advanceExercise();
      else{
        form.reset();
        session();
        const next=app.querySelector('#set-form');
        next.elements.weight.value=set.weight||'';
        next.elements.reps.focus({preventScroll:true});
      }
    }else if(log('sets',set)){
      form.reset();
      detail.querySelector('.notice').textContent='Serie guardada.';
    }
  }
  if(form.id==='checkin-form'){
    const date=String(data.get('date'));
    state.checkins=state.checkins.filter(entry=>entry.date!==date);
    log('checkins',{date,weight:Number(data.get('weight'))});
    progress();
  }
});
window.addEventListener('hashchange',()=>{draft=null;setupStep=0;render();window.scrollTo(0,0);});
render();
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
