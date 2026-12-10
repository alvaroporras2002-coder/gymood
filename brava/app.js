const app = document.querySelector('#app');
const detail = document.querySelector('#detail');
const defaults = {profile:null, workouts:[], meals:[], checkins:[], sets:[]};
let state;
try { state = {...defaults,...JSON.parse(localStorage.getItem('brava-v1'))}; }
catch { state = {...defaults}; }
let nutritionTab = 'recipes';
let pantryOnly = false;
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
function profile(){
  const p = state.profile || {name:'',level:'inicio',goal:'constancia',days:3,minutes:30,place:'casa',condition:'normal',diet:'todas',pantry:[],avoid:[]};
  const choices = (key,title) => '<details><summary>'+title+' <span class="subtle" data-count="'+key+'">'+p[key].length+' elegidos</span></summary>'+
    Object.entries(foodGroups).map(([category,list])=>'<fieldset><legend>'+category+'</legend>'+list.split(',').map(name=>'<label><input type="checkbox" name="'+key+'" value="'+esc(name)+'" '+(p[key].includes(name)?'checked':'')+'>'+name+'</label>').join('')+'</fieldset>').join('')+'</details>';
  app.innerHTML = heading(state.profile?'Tu perfil':'Armá tu punto de partida','Estas respuestas adaptan el plan y las ideas de comida. Podés cambiarlas cuando quieras.')+
    '<form class="section card" id="profile-form"><label>¿Cómo te llamás?<input name="name" maxlength="36" autocomplete="given-name" placeholder="Tu nombre" value="'+esc(p.name)+'"></label>'+
    select('goal','¿Qué querés priorizar?',[['constancia','Crear el hábito'],['fuerza','Ganar fuerza'],['musculo','Ganar músculo'],['resistencia','Mejorar mi resistencia']],p.goal)+
    select('level','¿Cuánta experiencia tenés?',[['inicio','Estoy empezando'],['medio','Ya entreno'],['avanzado','Entreno con experiencia']],p.level)+
    select('condition','¿Cómo te sentís para entrenar hoy?',[['normal','Con energía habitual'],['suave','Con poca energía o volviendo de una pausa'],['dolor','Con dolor o una lesión que limita movimientos']],p.condition)+
    select('place','¿Con qué equipo contás?',[['casa','Solo peso corporal'],['mancuernas','Mancuernas y banco'],['gym','Gimnasio completo']],p.place)+
    select('days','Días disponibles por semana',[[1,'1 día'],[2,'2 días'],[3,'3 días'],[4,'4 días'],[5,'5 días']],p.days)+
    select('minutes','Tiempo por sesión',[[15,'15 minutos'],[30,'30 minutos'],[45,'45 minutos'],[60,'60 minutos']],p.minutes)+
    select('diet','¿Qué tipo de recetas preferís?',[['todas','Todas'],['vegetariana','Vegetarianas']],p.diet)+
    choices('pantry','¿Qué alimentos tenés en casa?')+choices('avoid','¿Qué ingredientes querés excluir?')+
    '<button type="submit">Guardar mi perfil</button></form>';
}
function home(){
  const p = state.profile;
  const pick = recommended()[0];
  app.innerHTML = '<div class="hero"><div><h1>'+(p?.name?'Hola, '+esc(p.name)+'.':'Entrená')+'<em>'+ (p?.name?'Hoy es tuyo.':'a tu ritmo.')+'</em></h1><p>'+
    (p?'Tu plan reúne entrenamiento, recetas y progreso.':'Contanos cómo entrenás y qué tenés en casa para armar un plan para vos.')+'</p><a class="button" href="'+(p?'#entrenar':'#perfil')+'">'+(p?'Ver mi entrenamiento':'Crear mi perfil')+'</a></div></div>'+
    '<section><div class="heading"><h2>Tu semana</h2><a class="chip" href="#progreso">Ver progreso ↗</a></div><div class="grid">'+metrics(weekWorkouts()+(p?' / '+p.days:''),'sesiones completadas')+metrics(state.meals.filter(entry=>entry.date===today()).length,'comidas hoy')+metrics(state.sets.filter(entry=>entry.date===today()).length,'series hoy')+'</div></section>'+
    '<section><div class="heading"><h2>¿Qué cocinamos?</h2><a class="chip" href="#nutricion">Recetas ↗</a></div>'+
    (pick?card(pick.name,foodMatch(pick)+' de '+pick.ingredients.length+' ingredientes en casa','recipe',pick.id,pick.photo):empty('No hay recetas que coincidan con tus preferencias.'))+'</section>';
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
function plan(p){
  if(!p) return '<a href="#perfil" class="button secondary">Personalizar mi sesión</a>';
  if(p.condition==='dolor') return empty('Dejamos la sesión automática en pausa. Si el dolor limita tu movimiento, consultá a un profesional antes de retomar.');
  const preferred = p.goal==='resistencia'?['Cardio','Piernas','Centro','Empuje','Tirón']:['Piernas','Empuje','Tirón','Centro','Cardio'];
  const available = p.place==='gym'?exercises:exercises.filter(item=>item.equipment==='Sin equipo'||(p.place==='mancuernas'&&['Mancuernas','Banco'].includes(item.equipment)));
  const length = p.condition==='suave'?3:Number(p.minutes)===15?3:Number(p.minutes)===30?4:Number(p.minutes)===45?5:6;
  const cycle = weekWorkouts()%Number(p.days);
  const list = preferred.map((category,index)=>{
    const options = available.filter(item=>item.category===category);
    return options[(cycle+index+(p.level==='inicio'?0:1))%options.length];
  }).filter(Boolean);
  const extra = available.find(item=>item.category===list[0]?.category&&!list.includes(item));
  const chosen = [...list,...(extra?[extra]:[])].slice(0,length);
  const sets = p.condition==='suave'||p.level==='inicio'?2:p.level==='avanzado'&&p.goal==='musculo'?4:3;
  const reps = p.goal==='fuerza'&&p.level!=='inicio'?'5 a 8':'8 a 12';
  const timed = /^(Plancha|Marcha|Caminata|Bicicleta|Elíptica|Remo ergómetro|Sentadilla en pared)/;
  return '<div class="grid">'+chosen.map(item=>card(item.name,item.category==='Cardio'?'3 a 5 min suaves':timed.test(item.name)?sets+' series · 20 a 30 s':sets+' series · '+reps+' repeticiones','exercise',item.id)).join('')+
    '</div><div class="toolbar section"><button data-action="workout">Completar sesión</button><a class="button secondary" href="#perfil">Ajustar plan</a></div>';
}
function exerciseResults(){
  const term = normalize(document.querySelector('#query').value);
  const group = document.querySelector('#group').value;
  const items = exercises.filter(item=>(!group||item.category===group)&&normalize([item.name,item.muscle,item.equipment].join(' ')).includes(term));
  document.querySelector('#results').innerHTML = '<p class="list-count">'+items.length+' ejercicios</p><div class="grid">'+items.map(item=>card(item.name,item.muscle+' · '+item.equipment,'exercise',item.id,item.photos?.[0])).join('')+'</div>'+(!items.length?empty('No hay ejercicios con esos filtros.'):'');
}
function nutrition(){
  app.innerHTML = heading('Nutrición','Encontrá ideas con los ingredientes que ya tenés.')+
    '<div class="controls"><button class="chip" data-tab="recipes" aria-pressed="'+(nutritionTab==='recipes')+'">Recetas</button><button class="chip" data-tab="foods" aria-pressed="'+(nutritionTab==='foods')+'">Alimentos</button><a class="chip" href="#perfil">Editar despensa ↗</a></div>'+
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
function steps(items,labels,photos=[]){
  return '<ol class="steps">'+items.map((step,index)=>'<li>'+image(photos[index])+'<strong>'+labels[index]+'</strong><p>'+esc(step)+'</p></li>').join('')+'</ol>';
}
function openDetail(kind,id){
  const item = {exercise:exercises,recipe:recipes,food:foods}[kind]?.[id];
  if(!item) return;
  let content;
  if(kind==='exercise'){
    content = '<p>'+item.muscle+' · '+item.equipment+'</p>'+steps(item.steps,['1 · Posición inicial','2 · Movimiento','3 · Final'],item.photos)+
      '<form id="set-form" data-id="'+id+'"><label>Repeticiones <input name="reps" type="number" min="1" max="1000" required></label><label>Peso adicional (kg)<input name="weight" type="number" min="0" max="1000" step="0.01" placeholder="0"></label><button>Guardar serie</button></form>';
  } else if(kind==='recipe'){
    content = image(item.photo)+'<p>1 porción · '+foodMatch(item)+' de '+item.ingredients.length+' ingredientes en casa</p><ul>'+
      item.ingredients.map(([name,amount])=>'<li>'+amount+' de '+name+(state.profile?.pantry.includes(name)?' ✓':'')+'</li>').join('')+
      '</ul>'+steps(item.steps,['1 · Prepará la base','2 · Hacé el relleno','3 · Serví'])+'<button data-action="meal" data-id="'+id+'">Registrar esta comida</button>';
  } else {
    content = image(item.photo)+'<p>'+item.category+'</p>'+
      (state.profile?'<button class="section" data-action="food" data-id="'+id+'">'+(state.profile.pantry.includes(item.name)?'Quitar de mi despensa':'Agregar a mi despensa')+'</button>':'<a class="button section" href="#perfil">Crear mi despensa</a>');
  }
  detail.innerHTML = '<div class="heading"><h2 id="dialog-title">'+item.name+'</h2><button class="secondary close" data-action="close" aria-label="Cerrar">✕</button></div>'+content+'<p class="notice" role="status"></p>';
  detail.setAttribute('aria-labelledby','dialog-title');
  if(!detail.open) detail.showModal();
}
function progress(){
  const checkins = [...state.checkins].sort((a,b)=>a.date.localeCompare(b.date)).slice(-7);
  const values = checkins.map(entry=>entry.weight);
  const low = Math.min(...values)-1;
  const high = Math.max(...values)+1;
  const history = [
    ...state.workouts.map(entry=>({...entry,label:'Sesión completada',type:'workouts'})),
    ...state.meals.map(entry=>({...entry,label:recipes[entry.id].name,type:'meals'})),
    ...state.sets.map(entry=>({...entry,label:exercises[entry.id].name+' · '+entry.reps+' rep. · '+entry.weight+' kg',type:'sets'})),
    ...state.checkins.map(entry=>({...entry,label:entry.weight+' kg registrados',type:'checkins'}))
  ].sort((a,b)=>b.date.localeCompare(a.date)||b.time-a.time);
  app.innerHTML = heading('Progreso','Revisá las sesiones, series y comidas que registraste.')+
    '<div class="grid section">'+metrics(state.workouts.length,'sesiones')+metrics(state.sets.length,'series')+metrics(state.meals.length,'comidas')+'</div>'+
    '<section><div class="heading"><h2>Peso corporal</h2></div><form id="checkin-form" class="card"><label>Fecha<input type="date" name="date" max="'+today()+'" value="'+today()+'" required></label><label>Peso (kg)<input type="number" name="weight" min="1" max="700" step="0.01" required></label><button>Guardar medición</button></form>'+
    (checkins.length?'<div class="month-chart" aria-label="Últimas mediciones">'+checkins.map(entry=>'<div class="chart-row"><span>'+dateLabel(entry.date)+'</span><meter min="'+low+'" max="'+high+'" value="'+entry.weight+'" aria-label="Peso el '+dateLabel(entry.date)+'"></meter><span>'+entry.weight+' kg</span></div>').join('')+'</div>':'')+'</section>'+
    '<section><h2>Historial</h2><div class="history section">'+(history.length?history.map(entry=>'<div class="card"><div><strong>'+entry.label+'</strong><small>'+dateLabel(entry.date)+'</small></div><button class="secondary" data-action="remove" data-type="'+entry.type+'" data-key="'+entry.key+'">Quitar</button></div>').join(''):empty('Acá aparecerán tus primeros registros.'))+'</div></section>';
}
function render(){
  const route = location.hash.slice(1);
  const screens = {perfil:profile, entrenar:training, nutricion:nutrition, progreso:progress, hoy:home};
  const active = Object.hasOwn(screens,route)?route:state.profile?'hoy':'perfil';
  document.querySelectorAll('nav a').forEach(link=>{
    if(link.hash==='#'+active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if(detail.open) detail.close();
  screens[active]();
}
function log(type, entry={}){
  state[type].push({date:today(),time:Date.now(),key:crypto.randomUUID?.() || Math.random().toString(36).slice(2),...entry});
  return save();
}
document.addEventListener('click', event=>{
  const control = event.target.closest('button');
  if(!control) return;
  const {open,id,tab,action,type,key} = control.dataset;
  if(open) openDetail(open,Number(id));
  if(tab){nutritionTab=tab;nutrition();}
  if(action==='close') detail.close();
  if(action==='pantry'){
    pantryOnly=!pantryOnly;
    control.setAttribute('aria-pressed',String(pantryOnly));
    nutritionResults();
  }
  if(action==='food'){
    const name=foods[Number(id)].name;
    const pantry=state.profile.pantry;
    state.profile.pantry=pantry.includes(name)?pantry.filter(value=>value!==name):[...pantry,name];
    save();
    openDetail('food',Number(id));
    detail.querySelector('[data-action="food"]').focus();
  }
  if(action==='meal'&&log('meals',{id:Number(id)})){
    detail.querySelector('.notice').textContent='Comida registrada.';
    control.disabled=true;
  }
  if(action==='workout'&&log('workouts')){
    training();
    const status=document.createElement('p');
    status.setAttribute('role','status');
    status.className='notice';
    status.textContent='Sesión guardada. Podés verla en Progreso.';
    app.querySelector('.toolbar').after(status);
  }
  if(action==='remove'){
    state[type]=state[type].filter(entry=>entry.key!==key);
    save();
    progress();
  }
});
document.addEventListener('input',event=>{
  if(event.target.id==='query'){
    if(location.hash==='#entrenar') exerciseResults();
    if(location.hash==='#nutricion') nutritionResults();
  }
});
document.addEventListener('change',event=>{
  if(event.target.id==='group') exerciseResults();
  const key=event.target.name;
  if(['pantry','avoid'].includes(key)){
    const count=event.target.form.querySelectorAll('input[name="'+key+'"]:checked').length;
    event.target.form.querySelector('[data-count="'+key+'"]').textContent=count+' elegidos';
  }
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target;
  const data=new FormData(form);
  if(form.id==='profile-form'){
    state.profile={...Object.fromEntries(data),name:String(data.get('name')).trim(),pantry:data.getAll('pantry'),avoid:data.getAll('avoid')};
    save();
    location.hash='#hoy';
  }
  if(form.id==='set-form'&&log('sets',{id:Number(form.dataset.id),reps:Number(data.get('reps')),weight:Number(data.get('weight'))})){
    form.reset();
    detail.querySelector('.notice').textContent='Serie guardada.';
  }
  if(form.id==='checkin-form'){
    const date=String(data.get('date'));
    state.checkins=state.checkins.filter(entry=>entry.date!==date);
    log('checkins',{date,weight:Number(data.get('weight'))});
    progress();
  }
});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
render();
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
