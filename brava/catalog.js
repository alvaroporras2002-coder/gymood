const exerciseGroups = [
['Piernas','Cuádriceps',`Sentadilla trasera|Barra|Barra en la parte alta de la espalda, pies firmes.|Flexioná caderas y rodillas manteniendo la barra sobre el mediopié.|Empujá el suelo hasta quedar de pie.
Sentadilla frontal|Barra|Apoyá la barra en los deltoides y elevá los codos.|Bajá con el torso erguido y los talones apoyados.|Subí sin dejar caer los codos.
Sentadilla goblet|Mancuernas|Sostené una mancuerna cerca del pecho.|Bajá entre las caderas con las rodillas en línea con los pies.|Volvé de pie sin despegar los talones.
Sentadilla con peso corporal|Sin equipo|Separá los pies al ancho que te resulte cómodo.|Flexioná rodillas y caderas con los pies apoyados.|Empujá el piso para volver de pie.
Prensa de piernas|Máquina|Apoyá espalda y pies en la plataforma.|Bajá la plataforma manteniendo la pelvis sobre el respaldo.|Extendé las piernas sin golpear el tope.
Extensión de rodilla|Máquina|Alineá rodilla y pivote, con el rodillo sobre los tobillos.|Extendé ambas rodillas con control.|Bajá el rodillo sin soltar la tensión.
Zancada hacia atrás|Sin equipo|Parate con los pies al ancho de caderas.|Da un paso atrás y flexioná ambas piernas.|Impulsate con el pie delantero para volver.
Zancada caminando|Mancuernas|Sostené las mancuernas al costado.|Da un paso al frente y bajá la rodilla trasera.|Empujá con el pie delantero y avanzá.
Sentadilla búlgara|Mancuernas|Apoyá el empeine trasero en un banco estable.|Bajá flexionando la pierna delantera.|Subí impulsándote con el pie delantero.
Subida al cajón|Banco|Colocá todo un pie sobre un cajón estable.|Subí usando la pierna del cajón.|Bajá lentamente con la misma pierna.
Sentadilla española|Banda|Anclá la banda detrás de ambas rodillas.|Sentate hacia atrás con el torso erguido.|Volvé a extender las rodillas.
Sentadilla en pared|Sin equipo|Apoyá la espalda en la pared y adelantá los pies.|Deslizate hasta una altura cómoda.|Sostené la posición y subí con control.
Zancada lateral|Sin equipo|Parate con ambos pies mirando al frente.|Da un paso lateral y flexioná la rodilla de ese lado.|Empujá ese pie para volver al centro.
Sentadilla a banco|Banco|Colocá un banco estable detrás tuyo.|Bajá hasta tocarlo suavemente con las caderas.|Levantate sin impulsarte con las manos.
Sentadilla hack|Máquina|Apoyá espalda y hombros en el respaldo.|Flexioná las rodillas conservando el apoyo completo de los pies.|Subí con control hasta casi extenderlas.`],
['Piernas','Glúteos e isquios',`Peso muerto rumano|Barra|Sostené la barra frente a los muslos con rodillas suaves.|Llevá la cadera atrás y mantené la barra cerca de las piernas.|Extendé caderas para volver de pie.
Peso muerto convencional|Barra|Ubicá la barra sobre el mediopié y agarrala con ambos brazos rectos.|Empujá el piso y elevá la barra cerca del cuerpo.|Volvé al suelo flexionando caderas y rodillas.
Peso muerto sumo|Barra|Separá los pies y agarrá la barra entre las piernas.|Empujá el suelo y extendé caderas y rodillas.|Bajá la barra siguiendo el mismo recorrido.
Peso muerto con mancuernas|Mancuernas|Sostené las mancuernas a los lados de las piernas.|Llevá las caderas atrás y bajá las pesas junto a las piernas.|Empujá los pies y volvé a erguirte.
Rumano a una pierna|Mancuernas|Apoyate en un pie con la rodilla levemente flexionada.|Incliná el torso mientras la pierna libre se extiende atrás.|Volvé arriba manteniendo la pelvis nivelada.
Hip thrust|Barra|Apoyá la espalda alta en un banco estable y acolchá la barra.|Elevá la pelvis empujando con los pies.|Bajá la cadera sin perder el control.
Puente de glúteos|Sin equipo|Acostate con rodillas dobladas y pies en el suelo.|Elevá la pelvis manteniendo las costillas relajadas.|Bajá despacio hasta apoyar.
Puente unilateral|Sin equipo|Acostate con un pie firme y la otra pierna elevada.|Elevá la pelvis sin dejar que rote.|Bajá lentamente y cambiá de lado.
Curl femoral sentado|Máquina|Alineá la rodilla con el pivote y fijá los muslos.|Flexioná las rodillas llevando los talones atrás.|Extendé las piernas lentamente.
Curl femoral tumbado|Máquina|Apoyate boca abajo con el rodillo sobre los tobillos.|Acercá los talones sin levantar la pelvis.|Bajá el rodillo con control.
Patada de glúteo en polea|Polea|Anclá la tobillera y apoyá las manos en la estructura.|Extendé la pierna atrás sin arquear la espalda.|Volvé hasta quedar de pie y repetí.
Abducción lateral tumbada|Sin equipo|Acostate de lado con la pelvis alineada.|Elevá la pierna superior manteniendo el pie hacia el frente.|Descendé despacio.
Abducción sentada|Máquina|Sentate con la espalda apoyada y rodillas contra las almohadillas.|Abrí las piernas desde las caderas.|Cerrá en forma controlada.
Caminata lateral con banda|Banda|Colocá la banda por encima de las rodillas.|Da pasos laterales cortos con tensión en la banda.|Cambiá de dirección sin juntar del todo los pies.
Buenos días|Barra|Apoyá la barra en la espalda alta y aflojá las rodillas.|Llevá la cadera atrás manteniendo el torso firme.|Extendé la cadera hasta erguirte.`],
['Empuje','Pecho',`Press de banca|Barra|Apoyá pies y espalda alta, y agarrá la barra simétricamente.|Descendé hacia la parte media del pecho con control.|Empujá hasta extender los brazos.
Press inclinado|Mancuernas|Ajustá el banco a una inclinación moderada y elevá las pesas.|Bajá las pesas hacia los lados del pecho.|Empujá arriba sin chocar las mancuernas.
Press plano con mancuernas|Mancuernas|Acostate en un banco con los pies firmes.|Descendé las mancuernas junto al pecho.|Extendé los brazos sobre el pecho.
Press de pecho en máquina|Máquina|Ajustá el asiento para que las asas queden a media altura del pecho.|Empujá las asas hacia delante.|Regresá con la espalda apoyada.
Press en el suelo|Mancuernas|Acostate boca arriba con rodillas dobladas y mancuernas sobre el pecho.|Bajá hasta tocar suavemente el piso con los brazos.|Empujá hacia arriba sin rebotar.
Flexión clásica|Sin equipo|Tomá una posición de plancha alta, manos bajo o un poco fuera de los hombros.|Bajá el pecho manteniendo el cuerpo alineado.|Empujá el suelo hasta extender los brazos.
Flexión inclinada|Banco|Apoyá manos en un banco estable y extendé las piernas.|Acercá el pecho al banco con el cuerpo alineado.|Empujá el banco para volver.
Flexión con rodillas apoyadas|Sin equipo|Apoyá manos y rodillas, alineando hombros, cadera y rodillas.|Flexioná codos para acercar el pecho al piso.|Extendé los brazos sin hundir la cadera.
Aperturas con mancuernas|Mancuernas|Acostate y sostené pesas ligeras sobre el pecho con codos suaves.|Abrí ambos brazos hasta un rango cómodo.|Cerrá el arco sobre el pecho.
Cruce de poleas|Polea|Colocate entre las poleas con un pie adelantado.|Juntá las asas delante del pecho con codos semiflexionados.|Abrí los brazos con control.`],
['Empuje','Hombros',`Press militar|Barra|Sostené la barra a la altura de clavículas.|Empujala por encima de la cabeza con el torso firme.|Bajá al punto de partida.
Press sentado de hombro|Mancuernas|Sentate con respaldo y pesas a la altura de hombros.|Empujá las pesas hacia arriba.|Bajalas sin arquear la espalda.
Press Arnold|Mancuernas|Sostené las pesas delante de hombros con palmas hacia vos.|Rotá las palmas al frente mientras empujás arriba.|Deshacé el giro al bajar.
Elevación lateral|Mancuernas|Parate con pesas a los costados y codos suaves.|Elevá los brazos hacia los lados hasta un rango cómodo.|Bajá sin balancearte.
Elevación lateral unilateral|Polea|Agarrá el asa de una polea baja con la mano más alejada.|Elevá el brazo hacia el costado.|Regresá despacio evitando girar el torso.
Elevación frontal|Mancuernas|Empezá con mancuernas frente a los muslos.|Elevá una al frente a la altura del hombro.|Bajá y alterná.
Pájaros inclinados|Mancuernas|Hacé una bisagra de cadera con pesas bajo los hombros.|Abrí los brazos hacia los lados.|Descendé con el torso quieto.
Apertura inversa|Máquina|Sentate mirando al respaldo con las asas delante.|Abrí los brazos manteniendo codos suaves.|Volvé sin soltar el peso.`],
['Tirón','Espalda',`Jalón al pecho|Polea|Fijá los muslos y agarrá la barra por encima de la cabeza.|Bajá la barra hacia la parte alta del pecho.|Extendé los brazos sin elevarte del asiento.
Jalón agarre neutro|Polea|Usá un asa neutra y apoyá los muslos.|Llevá los codos hacia los costados del torso.|Dejá subir el asa gradualmente.
Dominada pronada|Barra fija|Colgate con palmas hacia delante.|Tirá llevando codos abajo hasta elevar el pecho.|Descendé con control.
Dominada supina|Barra fija|Colgate con las palmas hacia vos.|Llevá los codos hacia abajo hasta acercar la barbilla a la barra.|Descendé sin balancearte.
Dominada asistida|Máquina|Elegí el contrapeso y apoyate en la plataforma.|Tirá con los brazos hasta elevar el torso.|Bajá lentamente hasta extender los brazos.
Remo con barra|Barra|Incliná el torso desde la cadera y sostené la barra.|Tirá de la barra hacia las costillas inferiores.|Extendé los brazos sin cambiar la inclinación.
Remo unilateral|Mancuernas|Apoyá mano y rodilla en el banco con la pesa debajo del hombro.|Llevá el codo hacia la cadera.|Bajá la pesa sin girar el torso.
Remo sentado|Polea|Apoyá los pies y agarrá el asa con el torso firme.|Jalá el asa hacia el abdomen.|Extendé los brazos sin balancearte.
Remo con apoyo de pecho|Mancuernas|Apoyá el pecho en un banco inclinado.|Tirá de las pesas hacia las costillas.|Descendé lentamente sin despegar el pecho.
Remo invertido|Barra fija|Agarrá una barra baja estable con los talones apoyados.|Elevá el pecho hacia la barra manteniendo la cadera firme.|Descendé hasta extender los brazos.
Remo con banda|Banda|Anclá la banda de forma firme a la altura del pecho.|Tirá de ambos extremos llevando codos atrás.|Extendé los brazos manteniendo la tensión.
Pullover en polea|Polea|Agarrá la barra alta con brazos casi rectos.|Llevá la barra hacia los muslos desde los hombros.|Dejá subir la barra con control.
Face pull|Polea|Agarrá la cuerda de la polea a la altura del rostro.|Tirá hacia la cara separando las manos.|Extendé los brazos suavemente.
Encogimiento de hombros|Mancuernas|Sostené pesas a los lados con brazos rectos.|Elevá los hombros hacia arriba.|Bajalos sin hacer círculos.
Extensión en banco romano|Banco|Fijá los pies y ubicá el apoyo bajo la cadera.|Flexioná la cadera para inclinar el torso.|Extendé la cadera hasta alinear el cuerpo.`],
['Brazos','Bíceps y tríceps',`Curl alterno|Mancuernas|Parate con las pesas a los costados.|Flexioná un codo y girá la palma hacia arriba.|Bajá y alterná.
Curl martillo|Mancuernas|Sostené las pesas con las palmas enfrentadas.|Flexioná los codos manteniendo el agarre neutro.|Bajá sin mover los hombros.
Curl con barra|Barra|Agarrá la barra con las palmas al frente.|Flexioná los codos sin balancear el tronco.|Extendé los brazos con control.
Curl inclinado|Mancuernas|Sentate en un banco inclinado con los brazos colgando.|Flexioná los codos con las palmas hacia arriba.|Descendé sin llevar los hombros hacia delante.
Curl predicador|Máquina|Apoyá los brazos sobre la almohadilla.|Flexioná los codos manteniendo el apoyo.|Extendé hasta un rango cómodo.
Curl de concentración|Mancuernas|Sentate con el brazo apoyado en la cara interna del muslo.|Elevá la mancuerna flexionando el codo.|Bajá despacio y alterná.
Curl en polea|Polea|Agarrá la barra de una polea baja con las palmas hacia arriba.|Llevá la barra hacia el pecho flexionando codos.|Descendé con tensión.
Extensión de tríceps con cuerda|Polea|Sostené la cuerda con codos pegados al torso.|Extendé codos y separá las puntas de la cuerda.|Volvé sin desplazar los codos.
Extensión sobre la cabeza|Mancuernas|Elevá una mancuerna con ambas manos sobre la cabeza.|Flexioná los codos y bajá la pesa detrás de la cabeza.|Extendé los codos con control.
Press cerrado|Barra|En el banco, agarrá la barra aproximadamente al ancho de hombros.|Bajá hacia el pecho con codos cerca del cuerpo.|Empujá hasta extender los brazos.
Extensión tumbada|Mancuernas|Acostate con mancuernas sobre los hombros.|Flexioná los codos bajando las pesas a ambos lados de la cabeza.|Extendé sin desplazar los brazos superiores.
Patada de tríceps|Mancuernas|Incliná el torso y elevá el codo junto al cuerpo.|Extendé el antebrazo hacia atrás.|Flexioná el codo sin bajar el brazo.
Fondos asistidos|Máquina|Regulá el contrapeso, agarrá las barras y apoyate.|Flexioná codos hasta una profundidad cómoda.|Empujá las barras para subir.
Flexión cerrada|Sin equipo|Ubicá las manos debajo del pecho y estirá las piernas.|Bajá con los codos cerca del torso.|Empujá el piso sin arquear la espalda.
Curl inverso|Barra|Agarrá la barra con las palmas hacia abajo.|Flexioná codos con las muñecas alineadas.|Bajá controlando el peso.`],
['Centro','Abdomen y estabilidad',`Plancha frontal|Sin equipo|Apoyá antebrazos y puntas de pies.|Alineá cadera, hombros y tobillos.|Respirá mientras sostenés y apoyá rodillas al terminar.
Plancha lateral|Sin equipo|Apoyá un antebrazo bajo el hombro y apilá los pies.|Elevá la cadera manteniendo el pecho hacia el frente.|Descendé con control y alterná.
Dead bug|Sin equipo|Acostate con brazos arriba y rodillas sobre las caderas.|Alejá un brazo y la pierna opuesta sin arquear la espalda.|Volvé al centro y cambiá de lado.
Bird dog|Sin equipo|Apoyate en manos y rodillas.|Extendé un brazo y la pierna opuesta sin rotar la pelvis.|Volvé al centro y alterná.
Crunch|Sin equipo|Acostate con pies apoyados y manos cerca de la cabeza.|Elevá los omóplatos acercando costillas a la pelvis.|Bajá sin tirar del cuello.
Crunch inverso|Sin equipo|Acostate con rodillas flexionadas por encima de las caderas.|Enrollá suavemente la pelvis para acercar las rodillas.|Regresá sin impulso.
Crunch con cuerda|Polea|Arrodillate con la cuerda junto a la cabeza.|Acercá las costillas a la pelvis flexionando el tronco.|Enderezate con control.
Press Pallof|Polea|Parate de lado y sostené el asa junto al esternón.|Extendé los brazos sin girar el tronco.|Regresá y cambiá de lado.
Marcha del granjero|Mancuernas|Sostené una pesa en cada mano.|Caminá con pasos controlados y tronco erguido.|Detenete antes de apoyar las pesas.
Marcha unilateral|Mancuernas|Sostené una mancuerna en una mano.|Caminá manteniendo ambos hombros a la misma altura.|Detenete y cambiá de mano.
Elevación de rodillas colgado|Barra fija|Colgate con brazos extendidos y hombros firmes.|Elevá las rodillas hacia la cadera sin balancearte.|Bajá lentamente.
Toque de hombros|Sin equipo|Tomá una plancha alta con pies separados.|Tocá un hombro con la mano opuesta sin girar la pelvis.|Volvé a apoyar y alterná.`],
['Piernas','Pantorrillas',`Elevación de talones de pie|Sin equipo|Parate con pies paralelos cerca de un apoyo.|Elevá los talones empujando con el antepié.|Bajá hasta el suelo con control.
Elevación de talones sentado|Máquina|Colocá el antepié y ajustá la almohadilla sobre los muslos.|Elevá los talones.|Descendé lentamente en un rango cómodo.
Elevación de talón unilateral|Sin equipo|Apoyá un pie y sujetate de una superficie firme.|Elevá el talón de la pierna apoyada.|Bajá despacio y alterná.
Elevación de talones en prensa|Máquina|Apoyá el antepié sobre una plataforma estable con seguros ajustados.|Empujá desde los tobillos.|Dejá volver los talones de forma controlada.
Elevación de puntas|Sin equipo|Apoyá la espalda en una pared con talones adelantados.|Elevá las puntas de los pies manteniendo los talones abajo.|Descendé con control.`],
['Cardio','Acondicionamiento',`Caminata en cinta|Máquina|Subí a la cinta detenida y elegí velocidad baja.|Caminá con pasos naturales y torso erguido.|Reducí la velocidad antes de bajarte.
Bicicleta estática|Máquina|Ajustá el asiento para dejar la rodilla levemente flexionada al pedalear.|Pedaleá a ritmo uniforme y con hombros relajados.|Reducí la resistencia y el ritmo antes de terminar.
Remo ergómetro|Máquina|Ajustá los pies y flexioná rodillas con brazos largos.|Empujá con piernas y luego llevá el asa al torso.|Extendé brazos antes de volver con las rodillas.
Elíptica|Máquina|Subí con la máquina detenida y apoyá ambos pies.|Mové pedales y manijas a ritmo constante.|Disminuí la velocidad antes de bajar.
Marcha en el sitio|Sin equipo|Parate erguido con pies separados al ancho de cadera.|Alterná la elevación de rodillas acompañando con los brazos.|Reducí la altura y el ritmo para finalizar.`]
];
const exercises = exerciseGroups.flatMap(([category,muscle,list]) => list.split('\n').map(row => {
  const [name,equipment,...steps] = row.split('|');
  return {name,category,muscle,equipment,steps};
})).map((item,id) => ({...item,id}));
const foodGroups = {
'Proteínas':'Pollo,Pavo,Carne magra,Cerdo,Atún,Salmón,Sardinas,Trucha,Camarones,Huevo,Tofu,Tempeh,Frijoles negros,Frijoles rojos,Lentejas,Garbanzos,Edamame,Arvejas,Frijoles blancos,Soya texturizada',
'Granos y raíces':'Arroz integral,Arroz blanco,Avena,Quinoa,Pan integral,Tortilla de maíz,Pasta integral,Papa,Camote,Yuca,Plátano verde,Maíz,Cuscús,Cebada,Bulgur,Pasta de arroz,Pan pita,Arepa,Ñame,Tiquireque',
'Verduras':'Tomate,Cebolla,Pepino,Zanahoria,Brócoli,Coliflor,Espinaca,Lechuga,Repollo,Chile dulce,Chayote,Ayote,Zucchini,Berenjena,Remolacha,Apio,Espárragos,Vainicas,Hongos,Rábano',
'Frutas':'Banano,Manzana,Pera,Mango,Piña,Papaya,Sandía,Melón,Fresa,Mora,Arándano,Naranja,Mandarina,Limón,Aguacate,Guayaba,Maracuyá,Uvas,Kiwi,Durazno',
'Despensa y lácteos':'Yogur natural,Leche,Queso fresco,Queso cottage,Kéfir,Leche de soya,Aceite de oliva,Semillas de chía,Linaza,Almendras,Nueces,Maní,Semillas de girasol,Mantequilla de maní,Cacao sin azúcar,Cilantro,Perejil,Ajo,Jengibre,Canela'
};
const foods = Object.entries(foodGroups).flatMap(([category,list])=>list.split(',').map(name=>({name,category})));
const bases = [
['Arroz integral','cocé el arroz en agua hasta que esté tierno','¾ taza cocida'],
['Quinoa','enjuagá y cocé la quinoa según el paquete','¾ taza cocida'],
['Camote','asá el camote en cubos hasta que esté tierno','1 mediano'],
['Papa','herví la papa en cubos hasta que esté tierna','1 mediana'],
['Tortilla de maíz','calentá las tortillas en una sartén','2 tortillas'],
['Pasta integral','cocé la pasta y escurrila','¾ taza cocida'],
['Arroz blanco','cocé el arroz y dejalo reposar tapado','¾ taza cocida'],
['Yuca','pelá y herví completamente la yuca, desechá el agua y retirá la fibra central','½ taza cocida'],
['Cuscús','hidratá el cuscús con agua caliente según el paquete','¾ taza cocida'],
['Pan pita','tostá ligeramente el pan pita y abrilo','1 unidad']
];
const fillings = [
['Pollo','cociná completamente el pollo y cortalo en tiras','120 g'],
['Atún','escurrí una lata de atún y desmenuzalo','1 lata pequeña'],
['Huevo','herví los huevos hasta que estén firmes, pelalos y cortalos','2 unidades'],
['Garbanzos','enjuagá y escurrí los garbanzos cocidos','¾ taza cocida'],
['Frijoles negros','calentá los frijoles previamente cocidos','¾ taza cocida'],
['Tofu','drená el tofu, cortalo en cubos y doralo en sartén','120 g'],
['Lentejas','cocé las lentejas hasta que estén tiernas y escurrilas','¾ taza cocida'],
['Salmón','cociná completamente el salmón y separalo en trozos','120 g'],
['Pavo','cociná completamente el pavo en una sartén y cortalo en tiras','120 g'],
['Edamame','herví el edamame desgranado según el paquete y escurrilo','¾ taza cocida']
];
const toppings = [['Tomate','½ taza, picado'],['Espinaca','1 taza, lavada'],['Pepino','½ taza, en cubos'],['Zanahoria','½ taza, rallada'],['Chile dulce','½ taza, en tiras']];
const recipes = bases.flatMap(([base,prep,portion],i)=>fillings.map(([protein,cook,amount],j)=>{
  const [vegetable,quantity] = toppings[(i+j)%toppings.length];
  const assemble = i === 4 ? 'Repartí el relleno sobre las tortillas.' : i === 9 ? 'Rellená el pan pita.' : 'Serví la base en un plato y agregá el relleno.';
  return {id:i*fillings.length+j,name:base+' con '+protein.toLowerCase()+' y '+vegetable.toLowerCase(),ingredients:[[base,portion],[protein,amount],[vegetable,quantity],['Limón','al gusto']],vegetarian:[2,3,4,5,6,9].includes(j),steps:[prep,cook,assemble+' Agregá '+vegetable.toLowerCase()+' y terminá con unas gotas de limón.']};
}));

['Sentadilla con peso corporal','Flexión clásica','Puente de glúteos'].forEach((name,row)=>{
  const exercise = exercises.find(item=>item.name===name);
  const descriptions = [
    ['De pie con ambos brazos al frente','Rodillas flexionadas y cadera atrás, con pies apoyados','Regreso a la posición de pie'],
    ['Plancha alta con los brazos extendidos','Pecho cerca del suelo y cuerpo alineado','Regreso a la plancha alta'],
    ['Espalda en el suelo con los pies apoyados','Cadera elevada con los hombros en el suelo','Pelvis de vuelta en el suelo']
  ];
  exercise.photos = descriptions[row].map((alt,column)=>({src:'photos/exercise-'+(row*3+column)+'.webp',alt}));
});
bases.slice(0,9).forEach(([name],index)=>{
  foods.find(food=>food.name===name).photo={src:'photos/food-'+index+'.webp',alt:name};
});
recipes.slice(0,9).forEach((recipe,index)=>{
  recipe.photo={src:'photos/recipe-'+index+'.webp',alt:recipe.name};
});

// Each row maps a catalog index to a group of adjacent image tiles.
const photoTiles = {"exercises":[[0,"exercises-01.webp",0,3,4,300,266],[1,"exercises-01.webp",3,3,4,300,266],[2,"exercises-01.webp",6,3,4,300,266],[4,"exercises-01.webp",9,3,4,300,266],[5,"exercises-02.webp",0,3,4,300,266],[6,"exercises-02.webp",3,3,4,300,266],[7,"exercises-02.webp",6,3,4,300,266],[8,"exercises-02.webp",9,3,4,300,266],[9,"exercises-03.webp",0,3,4,300,266],[10,"exercises-03.webp",3,3,4,300,266],[11,"exercises-03.webp",6,3,4,300,266],[12,"exercises-03.webp",9,3,4,300,266],[13,"exercises-04.webp",0,3,4,300,266],[14,"exercises-04.webp",3,3,4,300,266],[15,"exercises-04.webp",6,3,4,300,266],[16,"exercises-04.webp",9,3,4,300,266],[17,"exercises-05.webp",0,3,4,300,266],[18,"exercises-05.webp",3,3,4,300,266],[19,"exercises-05.webp",6,3,4,300,266],[20,"exercises-05.webp",9,3,4,300,266],[22,"exercises-06.webp",0,3,4,300,266],[23,"exercises-06.webp",3,3,4,300,266],[24,"exercises-06.webp",6,3,4,300,266],[25,"exercises-06.webp",9,3,4,300,266],[26,"exercises-07.webp",0,3,4,300,266],[27,"exercises-07.webp",3,3,4,300,266],[28,"exercises-07.webp",6,3,4,300,266],[29,"exercises-07.webp",9,3,4,300,266],[30,"exercises-08.webp",0,3,4,300,266],[31,"exercises-08.webp",3,3,4,300,266],[32,"exercises-08.webp",6,3,4,300,266],[33,"exercises-08.webp",9,3,4,300,266],[34,"exercises-09.webp",0,3,4,300,266],[36,"exercises-09.webp",3,3,4,300,266],[37,"exercises-09.webp",6,3,4,300,266],[38,"exercises-09.webp",9,3,4,300,266],[39,"exercises-10.webp",0,3,4,300,266],[40,"exercises-10.webp",3,3,4,300,266],[41,"exercises-10.webp",6,3,4,300,266],[42,"exercises-10.webp",9,3,4,300,266],[43,"exercises-11.webp",0,3,4,300,266],[44,"exercises-11.webp",3,3,4,300,266],[45,"exercises-11.webp",6,3,4,300,266],[46,"exercises-11.webp",9,3,4,300,266],[47,"exercises-12.webp",0,3,4,300,266],[48,"exercises-12.webp",3,3,4,300,266],[49,"exercises-12.webp",6,3,4,300,266],[50,"exercises-12.webp",9,3,4,300,266],[51,"exercises-13.webp",0,3,4,300,266],[52,"exercises-13.webp",3,3,4,300,266],[53,"exercises-13.webp",6,3,4,300,266],[54,"exercises-13.webp",9,3,4,300,266],[55,"exercises-14.webp",0,3,4,300,266],[56,"exercises-14.webp",3,3,4,300,266],[57,"exercises-14.webp",6,3,4,300,266],[58,"exercises-14.webp",9,3,4,300,266],[59,"exercises-15.webp",0,3,4,300,266],[60,"exercises-15.webp",3,3,4,300,266],[61,"exercises-15.webp",6,3,4,300,266],[62,"exercises-15.webp",9,3,4,300,266],[63,"exercises-16.webp",0,3,4,300,266],[64,"exercises-16.webp",3,3,4,300,266],[65,"exercises-16.webp",6,3,4,300,266],[66,"exercises-16.webp",9,3,4,300,266],[67,"exercises-17.webp",0,3,4,300,266],[68,"exercises-17.webp",3,3,4,300,266],[69,"exercises-17.webp",6,3,4,300,266],[70,"exercises-17.webp",9,3,4,300,266],[71,"exercises-18.webp",0,3,4,300,266],[72,"exercises-18.webp",3,3,4,300,266],[73,"exercises-18.webp",6,3,4,300,266],[74,"exercises-18.webp",9,3,4,300,266],[75,"exercises-19.webp",0,3,4,300,266],[76,"exercises-19.webp",3,3,4,300,266],[77,"exercises-19.webp",6,3,4,300,266],[78,"exercises-19.webp",9,3,4,300,266],[79,"exercises-20.webp",0,3,4,300,266],[80,"exercises-20.webp",3,3,4,300,266],[81,"exercises-20.webp",6,3,4,300,266],[82,"exercises-20.webp",9,3,4,300,266],[83,"exercises-21.webp",0,3,4,300,266],[84,"exercises-21.webp",3,3,4,300,266],[85,"exercises-21.webp",6,3,4,300,266],[86,"exercises-21.webp",9,3,4,300,266],[87,"exercises-22.webp",0,3,4,300,266],[88,"exercises-22.webp",3,3,4,300,266],[89,"exercises-22.webp",6,3,4,300,266],[90,"exercises-22.webp",9,3,4,300,266],[91,"exercises-23.webp",0,3,4,300,266],[92,"exercises-23.webp",3,3,4,300,266],[93,"exercises-23.webp",6,3,4,300,266],[94,"exercises-23.webp",9,3,4,300,266],[95,"exercises-24.webp",0,3,4,300,266],[96,"exercises-24.webp",3,3,4,300,266],[97,"exercises-24.webp",6,3,4,300,266],[98,"exercises-24.webp",9,3,4,300,266],[99,"exercises-25.webp",0,3,1,300,266]],"foods":[[0,"foods-01.webp",0,4,4,264,264],[1,"foods-01.webp",1,4,4,264,264],[2,"foods-01.webp",2,4,4,264,264],[3,"foods-01.webp",3,4,4,264,264],[4,"foods-01.webp",4,4,4,264,264],[5,"foods-01.webp",5,4,4,264,264],[6,"foods-01.webp",6,4,4,264,264],[7,"foods-01.webp",7,4,4,264,264],[8,"foods-01.webp",8,4,4,264,264],[9,"foods-01.webp",9,4,4,264,264],[10,"foods-01.webp",10,4,4,264,264],[11,"foods-01.webp",11,4,4,264,264],[12,"foods-01.webp",12,4,4,264,264],[13,"foods-01.webp",13,4,4,264,264],[14,"foods-01.webp",14,4,4,264,264],[15,"foods-01.webp",15,4,4,264,264],[16,"foods-02.webp",0,4,4,264,264],[17,"foods-02.webp",1,4,4,264,264],[18,"foods-02.webp",2,4,4,264,264],[19,"foods-02.webp",3,4,4,264,264],[22,"foods-02.webp",4,4,4,264,264],[24,"foods-02.webp",5,4,4,264,264],[30,"foods-02.webp",6,4,4,264,264],[31,"foods-02.webp",7,4,4,264,264],[33,"foods-02.webp",8,4,4,264,264],[34,"foods-02.webp",9,4,4,264,264],[35,"foods-02.webp",10,4,4,264,264],[36,"foods-02.webp",11,4,4,264,264],[37,"foods-02.webp",12,4,4,264,264],[38,"foods-02.webp",13,4,4,264,264],[39,"foods-02.webp",14,4,4,264,264],[40,"foods-02.webp",15,4,4,264,264],[41,"foods-03.webp",0,4,4,264,264],[42,"foods-03.webp",1,4,4,264,264],[43,"foods-03.webp",2,4,4,264,264],[44,"foods-03.webp",3,4,4,264,264],[45,"foods-03.webp",4,4,4,264,264],[46,"foods-03.webp",5,4,4,264,264],[47,"foods-03.webp",6,4,4,264,264],[48,"foods-03.webp",7,4,4,264,264],[49,"foods-03.webp",8,4,4,264,264],[50,"foods-03.webp",9,4,4,264,264],[51,"foods-03.webp",10,4,4,264,264],[52,"foods-03.webp",11,4,4,264,264],[53,"foods-03.webp",12,4,4,264,264],[54,"foods-03.webp",13,4,4,264,264],[55,"foods-03.webp",14,4,4,264,264],[56,"foods-03.webp",15,4,4,264,264],[57,"foods-04.webp",0,4,4,264,264],[58,"foods-04.webp",1,4,4,264,264],[59,"foods-04.webp",2,4,4,264,264],[60,"foods-04.webp",3,4,4,264,264],[61,"foods-04.webp",4,4,4,264,264],[62,"foods-04.webp",5,4,4,264,264],[63,"foods-04.webp",6,4,4,264,264],[64,"foods-04.webp",7,4,4,264,264],[65,"foods-04.webp",8,4,4,264,264],[66,"foods-04.webp",9,4,4,264,264],[67,"foods-04.webp",10,4,4,264,264],[68,"foods-04.webp",11,4,4,264,264],[69,"foods-04.webp",12,4,4,264,264],[70,"foods-04.webp",13,4,4,264,264],[71,"foods-04.webp",14,4,4,264,264],[72,"foods-04.webp",15,4,4,264,264],[73,"foods-05.webp",0,4,4,264,264],[74,"foods-05.webp",1,4,4,264,264],[75,"foods-05.webp",2,4,4,264,264],[76,"foods-05.webp",3,4,4,264,264],[77,"foods-05.webp",4,4,4,264,264],[78,"foods-05.webp",5,4,4,264,264],[79,"foods-05.webp",6,4,4,264,264],[80,"foods-05.webp",7,4,4,264,264],[81,"foods-05.webp",8,4,4,264,264],[82,"foods-05.webp",9,4,4,264,264],[83,"foods-05.webp",10,4,4,264,264],[84,"foods-05.webp",11,4,4,264,264],[85,"foods-05.webp",12,4,4,264,264],[86,"foods-05.webp",13,4,4,264,264],[87,"foods-05.webp",14,4,4,264,264],[88,"foods-05.webp",15,4,4,264,264],[89,"foods-06.webp",0,4,3,264,264],[90,"foods-06.webp",1,4,3,264,264],[91,"foods-06.webp",2,4,3,264,264],[92,"foods-06.webp",3,4,3,264,264],[93,"foods-06.webp",4,4,3,264,264],[94,"foods-06.webp",5,4,3,264,264],[95,"foods-06.webp",6,4,3,264,264],[96,"foods-06.webp",7,4,3,264,264],[97,"foods-06.webp",8,4,3,264,264],[98,"foods-06.webp",9,4,3,264,264],[99,"foods-06.webp",10,4,3,264,264]],"recipes":[[9,"recipes-01.webp",0,4,4,264,264],[10,"recipes-01.webp",1,4,4,264,264],[11,"recipes-01.webp",2,4,4,264,264],[12,"recipes-01.webp",3,4,4,264,264],[13,"recipes-01.webp",4,4,4,264,264],[14,"recipes-01.webp",5,4,4,264,264],[15,"recipes-01.webp",6,4,4,264,264],[16,"recipes-01.webp",7,4,4,264,264],[17,"recipes-01.webp",8,4,4,264,264],[18,"recipes-01.webp",9,4,4,264,264],[19,"recipes-01.webp",10,4,4,264,264],[20,"recipes-01.webp",11,4,4,264,264],[21,"recipes-01.webp",12,4,4,264,264],[22,"recipes-01.webp",13,4,4,264,264],[23,"recipes-01.webp",14,4,4,264,264],[24,"recipes-01.webp",15,4,4,264,264],[25,"recipes-02.webp",0,4,4,264,264],[26,"recipes-02.webp",1,4,4,264,264],[27,"recipes-02.webp",2,4,4,264,264],[28,"recipes-02.webp",3,4,4,264,264],[29,"recipes-02.webp",4,4,4,264,264],[30,"recipes-02.webp",5,4,4,264,264],[31,"recipes-02.webp",6,4,4,264,264],[32,"recipes-02.webp",7,4,4,264,264],[33,"recipes-02.webp",8,4,4,264,264],[34,"recipes-02.webp",9,4,4,264,264],[35,"recipes-02.webp",10,4,4,264,264],[36,"recipes-02.webp",11,4,4,264,264],[37,"recipes-02.webp",12,4,4,264,264],[38,"recipes-02.webp",13,4,4,264,264],[39,"recipes-02.webp",14,4,4,264,264],[40,"recipes-02.webp",15,4,4,264,264],[41,"recipes-03.webp",0,4,4,264,264],[42,"recipes-03.webp",1,4,4,264,264],[43,"recipes-03.webp",2,4,4,264,264],[44,"recipes-03.webp",3,4,4,264,264],[45,"recipes-03.webp",4,4,4,264,264],[46,"recipes-03.webp",5,4,4,264,264],[47,"recipes-03.webp",6,4,4,264,264],[48,"recipes-03.webp",7,4,4,264,264],[49,"recipes-03.webp",8,4,4,264,264],[50,"recipes-03.webp",9,4,4,264,264],[51,"recipes-03.webp",10,4,4,264,264],[52,"recipes-03.webp",11,4,4,264,264],[53,"recipes-03.webp",12,4,4,264,264],[54,"recipes-03.webp",13,4,4,264,264],[55,"recipes-03.webp",14,4,4,264,264],[56,"recipes-03.webp",15,4,4,264,264],[57,"recipes-04.webp",0,4,4,264,264],[58,"recipes-04.webp",1,4,4,264,264],[59,"recipes-04.webp",2,4,4,264,264],[60,"recipes-04.webp",3,4,4,264,264],[61,"recipes-04.webp",4,4,4,264,264],[62,"recipes-04.webp",5,4,4,264,264],[63,"recipes-04.webp",6,4,4,264,264],[64,"recipes-04.webp",7,4,4,264,264],[65,"recipes-04.webp",8,4,4,264,264],[66,"recipes-04.webp",9,4,4,264,264],[67,"recipes-04.webp",10,4,4,264,264],[68,"recipes-04.webp",11,4,4,264,264],[69,"recipes-04.webp",12,4,4,264,264],[70,"recipes-04.webp",13,4,4,264,264],[71,"recipes-04.webp",14,4,4,264,264],[72,"recipes-04.webp",15,4,4,264,264],[73,"recipes-05.webp",0,4,4,264,264],[74,"recipes-05.webp",1,4,4,264,264],[75,"recipes-05.webp",2,4,4,264,264],[76,"recipes-05.webp",3,4,4,264,264],[77,"recipes-05.webp",4,4,4,264,264],[78,"recipes-05.webp",5,4,4,264,264],[79,"recipes-05.webp",6,4,4,264,264],[80,"recipes-05.webp",7,4,4,264,264],[81,"recipes-05.webp",8,4,4,264,264],[82,"recipes-05.webp",9,4,4,264,264],[83,"recipes-05.webp",10,4,4,264,264],[84,"recipes-05.webp",11,4,4,264,264],[85,"recipes-05.webp",12,4,4,264,264],[86,"recipes-05.webp",13,4,4,264,264],[87,"recipes-05.webp",14,4,4,264,264],[88,"recipes-05.webp",15,4,4,264,264],[89,"recipes-06.webp",0,4,3,264,264],[90,"recipes-06.webp",1,4,3,264,264],[91,"recipes-06.webp",2,4,3,264,264],[92,"recipes-06.webp",3,4,3,264,264],[93,"recipes-06.webp",4,4,3,264,264],[94,"recipes-06.webp",5,4,3,264,264],[95,"recipes-06.webp",6,4,3,264,264],[96,"recipes-06.webp",7,4,3,264,264],[97,"recipes-06.webp",8,4,3,264,264],[98,"recipes-06.webp",9,4,3,264,264],[99,"recipes-06.webp",10,4,3,264,264]]};
const tilePhoto = (src, tile, columns, rows, width, height, alt) => ({
  src: 'photos/catalog/' + src,
  alt,
  tile: { column: tile % columns, row: Math.floor(tile / columns), columns, rows, width, height }
});
for (const [index, src, first, columns, rows, width, height] of photoTiles.exercises) {
  const exercise = exercises[index];
  exercise.photos = exercise.steps.map((alt, phase) => tilePhoto(src, first + phase, columns, rows, width, height, alt));
}
for (const [kind, items] of Object.entries({foods, recipes})) {
  for (const [index, src, first, columns, rows, width, height] of photoTiles[kind]) {
    items[index].photo = tilePhoto(src, first, columns, rows, width, height, items[index].name);
  }
}

// Keep the existing recipe IDs stable for saved meal records.
[
  ['Avena con banano y canela',[['Avena','½ taza'],['Banano','1 unidad'],['Canela','al gusto']],['Cociná la avena en agua según el empaque.','Cortá el banano en rodajas.','Serví la avena con banano y canela.']],
  ['Yogur con fresa y chía',[['Yogur natural','¾ taza'],['Fresa','½ taza'],['Semillas de chía','1 cucharadita']],['Lavá y cortá las fresas.','Colocá el yogur y la chía en un tazón.','Añadí las fresas y serví.']],
  ['Tortillas con huevo y aguacate',[['Tortilla de maíz','2 unidades'],['Huevo','2 unidades'],['Aguacate','¼ unidad']],['Herví los huevos hasta que estén firmes.','Calentá las tortillas y cortá el aguacate.','Repartí los huevos en rodajas y el aguacate sobre las tortillas.']],
  ['Tostadas con cottage y mango',[['Pan integral','2 rebanadas'],['Queso cottage','½ taza'],['Mango','½ taza']],['Tostá el pan integral y cortá el mango.','Repartí el queso cottage sobre el pan.','Agregá el mango y serví.']]
].forEach(([name,ingredients,steps],index)=>{
  recipes.push({id:recipes.length,name,ingredients,steps,vegetarian:true,breakfast:true,photo:{src:'photos/breakfast-'+index+'.webp',alt:name}});
});
