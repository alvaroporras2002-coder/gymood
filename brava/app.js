const app = document.querySelector('#app');
const detail = document.querySelector('#detail');
const defaults = {profile:null, workouts:[], meals:[], checkins:[], sets:[], session:null};
let state;
try { state = {...defaults,...JSON.parse(localStorage.getItem('brava-v1'))}; }
catch { state = {...defaults}; }
let nutritionTab = 'recipes';
let pantryOnly = false;
let setupStep = 0;
let draft;
let movement = 0;
let recipeStep = -1;
let pantryView = 'selected';
const goals = [['constancia','Crear constancia'],['fuerza','Ganar fuerza'],['musculo','Ganar músculo'],['resistencia','Moverme más']];
const levels = [['inicio','Estoy empezando'],['medio','Ya entreno'],['avanzado','Tengo experiencia']];
const places = [['casa','Solo peso corporal'],['mancuernas','Mancuernas y banco'],['gym','Gimnasio completo']];
const conditions = [['normal','Con energía habitual'],['suave','Prefiero una sesión suave'],['dolor','Tengo dolor que limita el movimiento']];
const diets = [['todas','Todas las recetas'],['vegetariana','Vegetarianas']];
const defaultsProfile = {name:'',level:'inicio',goal:'constancia',days:3,minutes:30,place:'casa',condition:'normal',diet:'todas',pantry:[],avoid:[]};
const labelFor = (options,key) => options.find(([value])=>value===key)?.[1] || '';
const profileData = () => ({...defaultsProfile,...state.profile});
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
  try {localStorage.setItem('brava-v1',JSON.stringify(state));return true;}
  catch {alert('El navegador no pudo guardar tus cambios. Los datos siguen disponibles mientras mantenés abierta la app.');return false;}
}
function options(name, choices, value) {
  return '<div class="choices">'+choices.map(([key,label])=>'<label class="choice"><input type="radio" name="'+name+'" value="'+key+'" '+(String(key)===String(value)?'checked':'')+' required><span>'+label+'</span></label>').join('')+'</div>';
}
function setup(){
  draft ??= profileData();
  const screens = [
    ['¿Cómo te llamás?','Personalizá tu espacio con el nombre que preferís.','<label>Nombre <input name="name" maxlength="36" autocomplete="given-name" placeholder="Tu nombre" value="'+esc(draft.name)+'"></label>'],
    ['¿Qué querés lograr?','Vamos a adaptar tu plan a tu objetivo.',options('goal',goals,draft.goal)],
    ['¿Cómo entrenás hoy?','Contanos tu experiencia y cómo te sentís.', '<fieldset><legend>Experiencia</legend>'+options('level',levels,draft.level)+'</fieldset><fieldset><legend>Cómo te sentís</legend>'+options('condition',conditions,draft.condition)+'</fieldset>'],
    ['¿Qué tenés disponible?','Armamos la sesión con tu equipo y tu tiempo.',options('place',places,draft.place)+select('days','Días por semana',[[1,'1 día'],[2,'2 días'],[3,'3 días'],[4,'4 días'],[5,'5 días']],draft.days)+select('minutes','Tiempo por sesión',[[15,'15 minutos'],[30,'30 minutos'],[45,'45 minutos'],[60,'60 minutos']],draft.minutes)],
    ['¿Qué preferís cocinar?','Podés agregar lo que tenés en casa después de guardar tu perfil.',options('diet',diets,draft.diet)]
  ];
  const [title,subtitle,fields] = screens[setupStep];
  app.innerHTML = '<div class="setup"><div class="setup-top">'+(setupStep?'<button class="text-button" data-action="setup-back">‹ Atrás</button>':'<a class="text-button" href="#'+(state.profile?'perfil':'hoy')+'">‹ Volver</a>')+'<small>Paso '+(setupStep+1)+' de '+screens.length+'</small></div>'+
    '<progress class="setup-progress" max="'+screens.length+'" value="'+(setupStep+1)+'" aria-label="Avance del cuestionario"></progress>'+heading(title,subtitle)+
    '<form class="section" id="setup-form">'+fields+'<button class="full" type="submit">'+(setupStep===screens.length-1?'Guardar mi plan':'Continuar')+'</button></form></div>';
}
function profile(){
  const p = state.profile;
  if(!p){setup();return;}
  app.innerHTML = '<div class="profile-head"><span class="avatar large">'+esc((p.name||'B').charAt(0).toUpperCase())+'</span>'+heading(esc(p.name||'Tu perfil'),'Tu plan se adapta cuando actualizás estas preferencias.')+'</div>'+
    '<section class="panel"><h2>Entrenamiento</h2><dl class="profile-list"><div><dt>Objetivo</dt><dd>'+labelFor(goals,p.goal)+'</dd></div><div><dt>Experiencia</dt><dd>'+labelFor(levels,p.level)+'</dd></div><div><dt>Equipo</dt><dd>'+labelFor(places,p.place)+'</dd></div><div><dt>Disponibilidad</dt><dd>'+p.days+' días · '+p.minutes+' min</dd></div><div><dt>Estado de hoy</dt><dd>'+labelFor(conditions,p.condition)+'</dd></div></dl><a class="button secondary full" href="#configurar">Editar mi plan</a></section>'+
    '<section class="panel"><h2>Alimentación</h2><dl class="profile-list"><div><dt>Preferencia</dt><dd>'+labelFor(diets,p.diet)+'</dd></div><div><dt>Despensa</dt><dd>'+p.pantry.length+' ingredientes</dd></div><div><dt>Exclusiones</dt><dd>'+p.avoid.length+' ingredientes</dd></div></dl><div class="toolbar"><a class="button secondary" href="#despensa">Editar despensa</a><a class="button secondary" href="#exclusiones">Editar exclusiones</a></div></section>';
}
function home(){
  const p = state.profile;
  if(!p){
    app.innerHTML = heading('Tu salud, a tu ritmo','Armá un plan con tu tiempo, tu equipo y lo que tenés en casa.')+'<section class="hero"><img src="hero-home.webp" alt="Mujer con una mancuerna en un gimnasio en casa"><div class="hero-copy"><h2>Tu punto de partida</h2><a class="button full" href="#configurar">Crear mi plan</a></div></section>';
    return;
  }
  const pick = recommended()[0];
  app.innerHTML = heading('Tu plan de hoy',labelFor(goals,p.goal)+' · '+p.days+' días por semana')+sessionHero(p)+
    '<section><h2>¿Por qué este plan?</h2><p>'+labelFor(levels,p.level)+' · '+labelFor(places,p.place)+' · '+p.minutes+' minutos disponibles.</p></section>'+
    '<section class="section-line"><div class="heading"><h2>Comida para hoy</h2><a class="text-button" href="#despensa">Mi despensa ›</a></div>'+
    (pick&&p.pantry.length?card(pick.name,foodMatch(pick)+' de '+pick.ingredients.length+' ingredientes en casa','recipe',pick.id,pick.photo):'<a class="button secondary full" href="#despensa">Agregar lo que tengo en casa</a>')+'</section>'+
    '<section><div class="heading"><h2>Tu semana</h2><a class="text-button" href="#progreso">Ver progreso ›</a></div><div class="stats">'+metrics(weekWorkouts()+' / '+p.days,'sesiones')+metrics(state.sets.filter(entry=>entry.date===today()).length,'series hoy')+metrics(state.meals.filter(entry=>entry.date===today()).length,'comidas hoy')+'</div></section>';
}
function sessionHero(p){
  if(p.condition==='dolor') return empty('Tu sesión automática está en pausa por el dolor que reportaste. Podés actualizar cómo te sentís en tu perfil.');
  const list=workoutPlan(p);
  return '<section class="hero"><img src="hero-home.webp" alt="Mujer con una mancuerna en un gimnasio en casa"><div class="hero-copy"><h2>'+ (p.condition==='suave'?'Sesión suave':p.goal==='resistencia'?'Movete a tu ritmo':p.place==='gym'?'Fuerza en el gimnasio':'Fuerza en casa')+'</h2><p>'+p.minutes+' min disponibles · '+list.length+' ejercicios</p><button class="full" data-action="start-session">'+(state.session?'Retomar sesión':'Empezar sesión')+'</button></div></section>';
}
function weekWorkouts(){
  const start = new Date();
  start.setDate(start.getDate()-((start.getDay()+6)%7));
  return state.workouts.filter(entry=>entry.date>=today(start)&&entry.date<=today()).length;
}
function training(){
  const p = state.profile;
  const group = ['Piernas','Empuje','Tirón','Centro','Cardio','Brazos'];
  app.innerHTML = heading('Entrená','Buscá un ejercicio por nombre, músculo o equipo.')+
    '<section><div class="heading"><h2>Tu sesión</h2></div>'+plan(p)+'</section>'+
    '<section><h2>Biblioteca</h2><div class="controls"><input type="search" id="query" placeholder="Buscar ejercicios" aria-label="Buscar ejercicios"><select id="group" aria-label="Grupo muscular"><option value="">Todos los grupos</option>'+group.map(name=>'<option>'+name+'</option>').join('')+'</select></div><div id="results"></div></section>';
  exerciseResults();
}
function workoutPlan(p){
  const split = Number(p.days)>=4&&p.goal!=='resistencia'&&p.condition!=='suave';
  const preferred = p.goal==='resistencia'?['Cardio','Piernas','Centro','Empuje','Tirón','Brazos']
    :split?(weekWorkouts()%2===0?['Piernas','Centro','Cardio']:['Empuje','Tirón','Brazos','Centro'])
    :['Piernas','Empuje','Tirón','Centro',p.goal==='musculo'?'Brazos':'Cardio','Brazos'];
  const available = exercises.filter(item=>p.place==='gym'||item.equipment==='Sin equipo'||(p.place==='mancuernas'&&['Mancuernas','Banco'].includes(item.equipment)));
  const approachable = available.filter(item=>['Sin equipo','Mancuernas','Banco','Máquina','Polea'].includes(item.equipment));
  const pool = p.level==='inicio'||p.condition==='suave'?approachable:available;
  const limit = p.condition==='suave'?3:Math.min(6,2+Math.floor(Number(p.minutes)/15));
  const offset = state.workouts.length;
  const chosen = [...new Set(preferred)].map(group=>{
    const options = pool.filter(item=>item.category===group);
    return options[offset%options.length];
  }).filter(Boolean);
  return [...chosen,...pool.filter(item=>preferred.includes(item.category)&&!chosen.includes(item))].slice(0,limit);
}
function prescription(item,p){
  const count = p.condition==='suave'||p.level==='inicio'?2:p.level==='avanzado'&&p.goal==='musculo'?4:3;
  if(item.category==='Cardio') return {sets:1,reps:180,unit:'s'};
  if(/^(Plancha|Sentadilla en pared|Marcha)/.test(item.name)) return {sets:count,reps:25,unit:'s'};
  return {sets:count,reps:p.goal==='fuerza'&&p.level!=='inicio'?6:10,unit:'rep.'};
}
function plan(p){
  if(!p) return '<a href="#configurar" class="button secondary">Personalizar mi sesión</a>';
  if(p.condition==='dolor') return sessionHero(p);
  const entries = state.session?.items || workoutPlan(p).map(item=>({id:item.id,...prescription(item,p)}));
  return sessionHero(p)+'<ol class="routine">'+entries.map(({id,sets,reps,unit},index)=>{
    const item=exercises[id];
    return '<li><button class="card" data-open="exercise" data-id="'+id+'"><span class="routine-index">'+(index+1)+'</span><span><strong>'+esc(item.name)+'</strong><small>'+sets+' × '+reps+' '+unit+'</small></span><span aria-hidden="true">›</span></button></li>';
  }).join('')+'</ol>';
}
function session(){
  const active = state.session;
  if(state.profile?.condition==='dolor'||!active){location.hash='#entrenar';return;}
  const entry = active.items[active.index];
  if(!entry){
    app.innerHTML = heading('Sesión lista',active.recorded?'Guardá la sesión para verla en tu progreso.':'No registraste series en esta sesión.')+'<section><button class="full" data-action="finish-session">'+(active.recorded?'Guardar sesión':'Volver a progreso')+'</button></section>';
    return;
  }
  const item = exercises[entry.id];
  app.innerHTML = '<div class="setup-top"><a class="text-button" href="#entrenar">‹ Mi sesión</a><small>Ejercicio '+(active.index+1)+' de '+active.items.length+'</small></div>'+heading(item.name,entry.sets+' '+(entry.sets===1?'serie':'series')+' · '+entry.reps+' '+entry.unit)+
    phaseGuide(item)+seriesForm(item.id,entry,active.set+1)+'<div class="toolbar session-tools"><button class="secondary" data-action="next-exercise">Saltar ejercicio</button><button class="text-button" data-action="end-session">Cerrar sesión</button></div>';
}
function phaseGuide(item){
  const labels=['Inicio','Movimiento','Final'];
  return '<section class="movement">'+image(item.photos[movement],'movement-image')+'<div class="phases">'+labels.map((label,index)=>'<button class="phase" data-action="phase" data-id="'+index+'" aria-pressed="'+(index===movement)+'" aria-label="'+label+'">'+image(item.photos[index],'catalog-image')+'<span>'+label+'</span></button>').join('')+'</div><p class="callout">'+esc(item.steps[movement])+'</p></section>';
}
function seriesForm(id,entry={},number){
  const timed=entry.unit==='s';
  return '<form class="section panel" id="set-form" data-id="'+id+'" data-unit="'+(timed?'s':'rep.')+'"><h2>'+(number?'Serie '+number:'Registrar serie')+'</h2><div class="form-columns"><label>'+(timed?'Duración (s)':'Repeticiones')+'<input name="reps" type="number" inputmode="numeric" min="1" max="3600" value="'+(entry.reps||'')+'" required></label><label>Peso adicional (kg)<input name="weight" type="number" inputmode="decimal" min="0" max="1000" step="0.01" placeholder="0"></label></div><button class="full">Registrar serie</button></form>';
}
function exerciseResults(){
  const term = normalize(document.querySelector('#query').value);
  const group = document.querySelector('#group').value;
  const items = exercises.filter(item=>(!group||item.category===group)&&normalize([item.name,item.muscle,item.equipment].join(' ')).includes(term));
  document.querySelector('#results').innerHTML = '<p class="list-count">'+items.length+' ejercicios</p><div class="grid">'+items.map(item=>card(item.name,item.muscle+' · '+item.equipment,'exercise',item.id,item.photos?.[0])).join('')+'</div>'+(!items.length?empty('No hay ejercicios con esos filtros.'):'');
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
  app.innerHTML = heading(exclusions?'Ingredientes excluidos':'Tu despensa',exclusions?'Las recetas con estos ingredientes quedan fuera de tus recomendaciones.':'Marcá lo que tenés en casa.')+
    '<div class="controls"><input type="search" id="pantry-query" placeholder="Buscar un ingrediente" aria-label="Buscar ingrediente"></div>'+
    (exclusions?'':'<div class="toolbar"><button class="chip" data-action="pantry-view" data-id="selected" aria-pressed="'+(pantryView==='selected')+'">En casa</button><button class="chip" data-action="pantry-view" data-id="all" aria-pressed="'+(pantryView==='all')+'">Agregar ingredientes</button></div>')+
    '<div class="section" id="pantry-results"></div><div class="section"><a class="button full" href="#nutricion">Ver recetas'+(exclusions?'':' con mi despensa')+'</a></div>';
  pantryResults(exclusions);
}
function pantryResults(exclusions){
  const term=normalize(document.querySelector('#pantry-query').value.trim());
  const key=exclusions?'avoid':'pantry';
  const selected=state.profile[key];
  const list=foods.filter(item=>(exclusions||term||pantryView==='all'||!selected.length||selected.includes(item.name))&&normalize(item.name).includes(term));
  document.querySelector('#pantry-results').innerHTML=list.length?'<div class="grid">'+list.map(item=>{
    const checked=selected.includes(item.name);
    return '<button class="card ingredient" data-action="ingredient" data-id="'+foods.indexOf(item)+'" aria-pressed="'+checked+'">'+image(item.photo,'catalog-image')+'<span><strong>'+esc(item.name)+'</strong><i aria-hidden="true">'+(checked?'✓':'+')+'</i></span></button>';
  }).join('')+'</div>':empty(term?'No hay ingredientes con ese nombre.':'Todavía no tenés ingredientes seleccionados.');
}
function openDetail(kind,id,keepScroll=false){
  const item = {exercise:exercises,recipe:recipes,food:foods}[kind]?.[id];
  if(!item) return;
  const previousScroll = keepScroll?detail.scrollTop:0;
  detail.dataset.kind=kind;
  detail.dataset.id=id;
  let content;
  if(kind==='exercise'){
    content = '<p>'+item.muscle+' · '+item.equipment+'</p>'+phaseGuide(item)+seriesForm(id);
  } else if(kind==='recipe'){
    const count=foodMatch(item);
    const owned=state.profile?.pantry||[];
    if(recipeStep>=0){
      content='<section><p class="match">Paso '+(recipeStep+1)+' de '+item.steps.length+'</p><h3>'+['Prepará la base','Hacé el relleno','Serví'][recipeStep]+'</h3><p class="callout">'+esc(item.steps[recipeStep])+'</p><div class="toolbar">'+(recipeStep>0?'<button class="secondary" data-action="recipe-step" data-id="'+(recipeStep-1)+'">Atrás</button>':'')+
        (recipeStep<item.steps.length-1?'<button data-action="recipe-step" data-id="'+(recipeStep+1)+'">Siguiente paso</button>':'<button data-action="meal" data-id="'+id+'">Registrar comida</button>')+'</div></section>';
    }else{
      content=image(item.photo,'recipe-feature')+'<p class="match '+(count===item.ingredients.length?'matched':'')+'">'+count+' de '+item.ingredients.length+' ingredientes en casa</p><p>1 porción</p>'+
        '<section><h3>Ingredientes</h3><ul class="ingredient-list">'+item.ingredients.map(([name,amount])=>'<li><span>'+esc(name)+'<small>'+esc(amount)+'</small></span><span>'+ (owned.includes(name)?'✓ En casa':'Falta')+'</span></li>').join('')+
        '</ul><button class="full" data-action="recipe-step" data-id="0">Empezar a cocinar</button></section>';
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
    '<div class="stats section">'+metrics(state.workouts.length,'sesiones')+metrics(state.sets.length,'series')+metrics(state.meals.length,'comidas')+'</div>'+
    '<section><div class="heading"><h2>Peso corporal</h2></div><form id="checkin-form" class="card"><label>Fecha<input type="date" name="date" max="'+today()+'" value="'+today()+'" required></label><label>Peso (kg)<input type="number" name="weight" min="1" max="700" step="0.01" required></label><button>Guardar medición</button></form>'+
    (checkins.length?'<div class="month-chart" aria-label="Últimas mediciones">'+checkins.map(entry=>'<div class="chart-row"><span>'+dateLabel(entry.date)+'</span><meter min="'+low+'" max="'+high+'" value="'+entry.weight+'" aria-label="Peso el '+dateLabel(entry.date)+'"></meter><span>'+entry.weight+' kg</span></div>').join('')+'</div>':'')+'</section>'+
    '<section><h2>Historial</h2><div class="history section">'+(history.length?history.map(entry=>'<div class="card"><div><strong>'+entry.label+'</strong><small>'+dateLabel(entry.date)+'</small></div><button class="secondary" data-action="remove" data-type="'+entry.type+'" data-key="'+entry.key+'">Quitar</button></div>').join(''):empty('Acá aparecerán tus primeros registros.'))+'</div></section>';
}
function render(){
  const route = location.hash.slice(1);
  const screens = {perfil:profile, configurar:setup, entrenar:training, sesion:session, nutricion:nutrition, despensa:()=>pantryScreen(), exclusiones:()=>pantryScreen(true), progreso:progress, hoy:home};
  const active = Object.hasOwn(screens,route)?route:state.profile?'hoy':'configurar';
  document.body.dataset.screen=active;
  document.querySelector('.avatar-link').textContent=(state.profile?.name||'B').charAt(0).toUpperCase();
  const tab=({despensa:'nutricion',exclusiones:'nutricion',sesion:'entrenar'})[active]||active;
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
  movement=0;
  save();
  session();
  window.scrollTo(0,0);
}
document.addEventListener('click', event=>{
  const control = event.target.closest('button');
  if(!control) return;
  const {open,id,tab,action,type,key} = control.dataset;
  if(open){movement=0;recipeStep=-1;openDetail(open,Number(id));}
  if(tab){nutritionTab=tab;nutrition();}
  if(action==='close') detail.close();
  if(action==='setup-back'){
    Object.assign(draft,Object.fromEntries(new FormData(document.querySelector('#setup-form'))));
    setupStep--;setup();
  }
  if(action==='start-session'&&state.profile?.condition!=='dolor'){
    if(!state.session){
      state.session={items:workoutPlan(state.profile).map(item=>({id:item.id,...prescription(item,state.profile)})),index:0,set:0,recorded:0,exerciseIds:[]};
      save();
    }
    movement=0;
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
  if(action==='phase'){
    movement=Number(id);
    const guide=control.closest('.movement');
    const entry=onRoute('sesion')?state.session.items[state.session.index]:{id:Number(detail.dataset.id)};
    guide.outerHTML=phaseGuide(exercises[entry.id]);
    (detail.open?detail:app).querySelector('[data-action="phase"][data-id="'+id+'"]').focus({preventScroll:true});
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
  if(action==='pantry-view'){pantryView=id;pantryScreen();}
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
    if(log('meals',{id:Number(id)})) detail.querySelector('.notice').textContent='Comida registrada.';
  }
  if(action==='remove'){
    state[type]=state[type].filter(entry=>entry.key!==key);
    save();
    progress();
  }
});
document.addEventListener('input',event=>{
  if(event.target.id==='query'){
    if(onRoute('entrenar')) exerciseResults();
    if(onRoute('nutricion')) nutritionResults();
  }
  if(event.target.id==='pantry-query') pantryResults(onRoute('exclusiones'));
});
document.addEventListener('change',event=>{
  if(event.target.id==='group') exerciseResults();
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target;
  const data=new FormData(form);
  if(form.id==='setup-form'){
    Object.assign(draft,Object.fromEntries(data));
    if(setupStep<4){
      setupStep++;setup();window.scrollTo(0,0);
      return;
    }
    const prior=state.profile;
    state.profile={...draft,name:String(draft.name).trim()};
    if(prior&&['goal','level','place','condition','days','minutes'].some(key=>String(prior[key])!==String(state.profile[key]))) state.session=null;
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
