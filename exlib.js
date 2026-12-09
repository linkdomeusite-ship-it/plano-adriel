/* Biblioteca de exercícios: demonstração real (fotos do Free Exercise DB, domínio público),
   músculos, equipamento e grupo de substituição.
   sub = padrão de movimento; só se substitui dentro do mesmo padrão (ou do padrão "near"). */
(() => {
'use strict';
// [id, nome, equipamento, sub, músculos, animação, foto, nível(1=iniciante 2=intermediário), dicas?]
const R = [
 // ---- quadríceps / agachamentos
 ['hack','Agachamento hack','Máquina hack','sq','Quadríceps e glúteos','squat','Hack_Squat',1],
 ['legpress','Leg press 45°','Leg press','sq','Quadríceps e glúteos','legpress','Leg_Press',1],
 ['goblet','Agachamento goblet (halter no peito)','Halter ou kettlebell','sq','Quadríceps, glúteos e core','goblet','Goblet_Squat',1],
 ['dbsquat','Agachamento com halteres','Halteres','sq','Quadríceps e glúteos','goblet','Dumbbell_Squat',1],
 ['bbsquat','Agachamento livre com barra','Barra e rack','sq','Quadríceps, glúteos e core','goblet','Barbell_Squat',2],
 ['stepup','Subida no banco (step-up)','Banco e halteres','sq','Quadríceps e glúteos','bulgaro','Dumbbell_Step_Ups',1],
 ['lunge','Afundo com halteres','Halteres','sq','Quadríceps e glúteos','bulgaro','Dumbbell_Lunges',1],
 ['bulgaro','Agachamento búlgaro','Banco e halteres','sq','Quadríceps e glúteos','bulgaro','Split_Squat_with_Dumbbells',2],
 ['sumo','Agachamento sumô com halter','Halter ou kettlebell','sumo','Glúteos, adutores e quadríceps','sumo','Plie_Dumbbell_Squat',1],
 ['lpwide','Leg press com pés altos e afastados','Leg press','sumo','Glúteos, posteriores e quadríceps','legpress','Leg_Press',1],
 ['legext','Cadeira extensora','Cadeira extensora','qiso','Quadríceps','legext','Leg_Extensions',1],
 ['legext1','Cadeira extensora unilateral','Cadeira extensora','qiso','Quadríceps','legext','Single-Leg_Leg_Extension',1],
 ['lpnarrow','Leg press com pés baixos e juntos','Leg press','qiso','Quadríceps','legpress','Narrow_Stance_Leg_Press',1],
 // ---- posteriores
 ['legcurl','Mesa flexora','Mesa flexora','hcurl','Posteriores de coxa','legcurl','Lying_Leg_Curls',1],
 ['seatcurl','Cadeira flexora','Cadeira flexora','hcurl','Posteriores de coxa','seatcurl','Seated_Leg_Curl',1],
 ['standcurl','Flexora em pé','Flexora em pé ou polia baixa','hcurl','Posteriores de coxa','legcurl','Standing_Leg_Curl',1],
 ['ballcurl','Flexão de pernas na bola suíça','Bola suíça','hcurl','Posteriores de coxa e glúteos',null,'Ball_Leg_Curl',2],
 ['stiffdb','Stiff com halteres','Halteres','hinge','Posteriores de coxa e glúteos','stiff','Stiff-Legged_Dumbbell_Deadlift',1],
 ['stiffbb','Stiff com barra','Barra','hinge','Posteriores de coxa e glúteos','stiff','Stiff-Legged_Barbell_Deadlift',1],
 ['rdl','Levantamento terra romeno','Barra','hinge','Posteriores de coxa, glúteos e lombar','stiff','Romanian_Deadlift',2],
 // ---- glúteos
 ['hipthrust','Elevação pélvica com barra','Barra e banco','thrust','Glúteos e posteriores','hipthrust','Barbell_Hip_Thrust',1],
 ['bridge','Ponte de glúteo com barra (no chão)','Barra e colchonete','thrust','Glúteos e posteriores','hipthrust','Barbell_Glute_Bridge',1],
 ['bridge1','Ponte de glúteo unilateral','Peso do corpo','thrust','Glúteos','hipthrust','Single_Leg_Glute_Bridge',1],
 ['abdmach','Cadeira abdutora','Cadeira abdutora','abd','Glúteo médio','abdmachine','Thigh_Abductor',1],
 ['cableabd','Abdução na polia','Polia baixa e tornozeleira','abd','Glúteo médio','cableabd',null,1],
 ['sideraise','Abdução de quadril em pé','Peso do corpo ou caneleira','abd','Glúteo médio','cableabd','Side_Leg_Raises',1],
 ['monster','Caminhada lateral com elástico','Mini band (elástico)','abd','Glúteo médio','cableabd','Monster_Walk',1],
 ['kickcable','Coice na polia','Polia baixa e tornozeleira','gext','Glúteos','kickback','One-Legged_Cable_Kickback',1],
 ['kickfloor','Coice em quatro apoios','Peso do corpo ou caneleira','gext','Glúteos','kickback','Glute_Kickback',1],
 // ---- panturrilha
 ['calfstand','Panturrilha em pé na máquina','Máquina de panturrilha','calf','Panturrilhas','calf','Standing_Calf_Raises',1],
 ['calfseat','Panturrilha sentada','Máquina sentada','calf','Panturrilhas (sóleo)','calf','Seated_Calf_Raise',1],
 ['calflp','Panturrilha no leg press','Leg press','calf','Panturrilhas','calf','Calf_Press_On_The_Leg_Press_Machine',1],
 ['calfdb','Panturrilha em pé com halter','Halter e degrau','calf','Panturrilhas','calf','Standing_Dumbbell_Calf_Raise',1],
 // ---- costas
 ['pulldown','Puxada frontal aberta','Polia alta (pulley)','vpull','Dorsais e bíceps','pulldown','Wide-Grip_Lat_Pulldown',1],
 ['pullneutral','Puxada com pegada neutra (triângulo)','Polia alta (pulley)','vpull','Dorsais e bíceps','pulldown','V-Bar_Pulldown',1],
 ['pullsup','Puxada supinada','Polia alta (pulley)','vpull','Dorsais e bíceps','pulldown','Underhand_Cable_Pulldowns',1],
 ['straightarm','Pulldown com braços estendidos','Polia alta','vpull','Dorsais','pulldown','Straight-Arm_Pulldown',1],
 ['pullover','Pullover com halter','Halter e banco','vpull','Dorsais e peito',null,'Straight-Arm_Dumbbell_Pullover',1],
 ['seatrow','Remada baixa na polia','Polia baixa','row','Costas (meio) e bíceps','seatrow','Seated_Cable_Rows',1],
 ['rowmach','Remada na máquina','Máquina de remada','row','Costas (meio) e bíceps','seatrow','Leverage_Iso_Row',1],
 ['onerow','Remada unilateral com halter','Halter e banco','row','Dorsais e bíceps','onerow','One-Arm_Dumbbell_Row',1],
 ['bentdb','Remada curvada com halteres','Halteres','row','Costas e bíceps','bentrow','Bent_Over_Two-Dumbbell_Row',1],
 ['inclrow','Remada com peito apoiado no banco inclinado','Halteres e banco','row','Costas e ombro posterior','bentrow','Dumbbell_Incline_Row',1],
 ['bentbb','Remada curvada com barra','Barra','row','Costas e bíceps','bentrow','Bent_Over_Barbell_Row',2],
 ['rearfly','Crucifixo inverso com halteres','Halteres','rear','Ombro posterior e costas','rearfly','Reverse_Flyes',1],
 ['rearmach','Crucifixo inverso na máquina','Voador (pec deck)','rear','Ombro posterior e costas','rearfly','Reverse_Machine_Flyes',1],
 ['rearcable','Crucifixo inverso na polia','Polia','rear','Ombro posterior','rearfly','Cable_Rear_Delt_Fly',1],
 ['facepull','Face pull','Polia alta e corda','rear','Ombro posterior e costas alta',null,'Face_Pull',1],
 // ---- peito
 ['benchdb','Supino reto com halteres','Halteres e banco','cpress','Peito, tríceps e ombro anterior','bench','Dumbbell_Bench_Press',1],
 ['benchmach','Supino reto na máquina','Máquina de supino','cpress','Peito, tríceps e ombro anterior','bench','Leverage_Chest_Press',1],
 ['benchbb','Supino reto com barra','Barra e banco','cpress','Peito, tríceps e ombro anterior','bench','Barbell_Bench_Press_-_Medium_Grip',2],
 ['pushup','Flexão de braço','Peso do corpo','cpress','Peito, tríceps e core','pushup','Pushups',1],
 ['incdb','Supino inclinado com halteres','Halteres e banco inclinado','ipress','Peito (parte de cima) e ombro anterior','incline','Incline_Dumbbell_Press',1],
 ['incmach','Supino inclinado na máquina','Máquina inclinada','ipress','Peito (parte de cima) e ombro anterior','incline','Leverage_Incline_Chest_Press',1],
 ['incbb','Supino inclinado com barra','Barra e banco inclinado','ipress','Peito (parte de cima) e ombro anterior','incline','Barbell_Incline_Bench_Press_-_Medium_Grip',2],
 ['incpush','Flexão inclinada (mãos no banco)','Banco','ipress','Peito e tríceps','pushup','Incline_Push-Up',1],
 ['peckdeck','Crucifixo no voador (peck deck)','Voador','fly','Peito','fly','Butterfly',1],
 ['flydb','Crucifixo com halteres','Halteres e banco','fly','Peito','fly','Dumbbell_Flyes',1],
 ['crossover','Crucifixo na polia (cross over)','Polia dupla','fly','Peito','fly','Cable_Crossover',1],
 // ---- ombros
 ['pressmach','Desenvolvimento na máquina','Máquina de desenvolvimento','spress','Ombros e tríceps','press','Machine_Shoulder_Military_Press',1],
 ['pressdb','Desenvolvimento com halteres','Halteres e banco','spress','Ombros e tríceps','press','Dumbbell_Shoulder_Press',1],
 ['presscable','Desenvolvimento na polia','Polia','spress','Ombros e tríceps','press','Cable_Shoulder_Press',1],
 ['latdb','Elevação lateral com halteres','Halteres','lat','Ombro lateral','lateral','Side_Lateral_Raise',1],
 ['latcable','Elevação lateral na polia','Polia baixa','lat','Ombro lateral','lateral','Cable_Seated_Lateral_Raise',1],
 ['latseat','Elevação lateral sentado','Halteres e banco','lat','Ombro lateral','lateral','Seated_Side_Lateral_Raise',1],
 ['latband','Elevação lateral com elástico','Elástico','lat','Ombro lateral','lateral','Lateral_Raise_-_With_Bands',1],
 // ---- bíceps
 ['curlbb','Rosca direta com barra','Barra reta ou W','bi','Bíceps','curl','Barbell_Curl',1],
 ['curlalt','Rosca alternada com halteres','Halteres','bi','Bíceps','curl','Dumbbell_Alternate_Bicep_Curl',1],
 ['curlcable','Rosca na polia','Polia baixa','bi','Bíceps','curl','Standing_Biceps_Cable_Curl',1],
 ['curlmach','Rosca na máquina','Máquina de bíceps','bi','Bíceps','preacher','Machine_Bicep_Curl',1],
 ['hammer','Rosca martelo','Halteres','bi','Bíceps e antebraço','hammer','Hammer_Curls',1],
 ['hammerrope','Rosca martelo na polia com corda','Polia baixa e corda','bi','Bíceps e antebraço','hammer','Cable_Hammer_Curls_-_Rope_Attachment',1],
 ['preacher','Rosca Scott','Banco Scott','bi','Bíceps','preacher','Preacher_Curl',1],
 ['concentr','Rosca concentrada','Halter e banco','bi','Bíceps','preacher','Concentration_Curls',1],
 // ---- tríceps
 ['pushrope','Tríceps na polia com corda','Polia alta e corda','tri','Tríceps','pushdown','Triceps_Pushdown_-_Rope_Attachment',1],
 ['pushbar','Tríceps na polia com barra','Polia alta e barra','tri','Tríceps','pushdown','Triceps_Pushdown',1],
 ['ohcable','Tríceps francês na polia','Polia e corda','tri','Tríceps','overhead','Cable_Rope_Overhead_Triceps_Extension',1],
 ['ohdb','Tríceps francês com halter','Halter','tri','Tríceps','overhead','Standing_Dumbbell_Triceps_Extension',1],
 ['skull','Tríceps testa','Barra W ou halteres e banco','tri','Tríceps','skull','EZ-Bar_Skullcrusher',1],
 ['trikick','Tríceps coice com halter','Halter e banco','tri','Tríceps',null,'Tricep_Dumbbell_Kickback',1],
 ['benchdip','Mergulho no banco','Banco','tri','Tríceps e peito',null,'Bench_Dips',2],
 // ---- abdômen
 ['crunch','Abdominal no chão','Colchonete','abs','Abdômen','crunch','Crunches',1],
 ['cablecrunch','Abdominal na polia (ajoelhado)','Polia alta e corda','abs','Abdômen','cablecrunch','Cable_Crunch',1],
 ['abmach','Abdominal na máquina','Máquina de abdominal','abs','Abdômen',null,'Ab_Crunch_Machine',1],
 ['revcrunch','Abdominal infra (reverse crunch)','Colchonete','abs','Abdômen (parte de baixo)','legraise','Reverse_Crunch',1],
 ['legraise','Elevação de pernas deitado','Banco ou colchonete','abs','Abdômen (parte de baixo)','legraise','Flat_Bench_Lying_Leg_Raise',1],
 ['plank','Prancha','Colchonete','core','Abdômen e core','plank','Plank',1],
 // ---- cardio
 ['bike','Bike ergométrica','Bike','cardio','Condicionamento e pernas','bike','Bicycling_Stationary',1],
 ['recumbent','Bike horizontal','Bike horizontal','cardio','Condicionamento e pernas','bike','Recumbent_Bike',1],
 ['treadmill','Esteira (caminhada inclinada)','Esteira','cardio','Condicionamento e pernas','treadmill','Walking_Treadmill',1],
 ['elliptical','Elíptico (transport)','Elíptico','cardio','Condicionamento','treadmill','Elliptical_Trainer',1],
 ['stair','Escada (stair climber)','Escada ergométrica','cardio','Condicionamento, glúteos e pernas','treadmill','Step_Mill',1]
];
const TIPS = {
 ballcurl: ['Deite de costas com os calcanhares sobre a bola.', 'Suba o quadril até alinhar o corpo.', 'Puxe a bola em direção ao glúteo dobrando os joelhos.', 'Volte devagar sem deixar o quadril cair.'],
 pullover: ['Deite com as costas apoiadas no banco, halter acima do peito.', 'Cotovelos levemente dobrados e fixos.', 'Leve o halter para trás da cabeça até sentir alongar.', 'Volte puxando com as costas.'],
 facepull: ['Corda na altura do rosto.', 'Puxe em direção ao rosto abrindo as mãos para os lados.', 'Cotovelos altos, escápulas juntas no final.', 'Volte devagar.'],
 trikick: ['Tronco inclinado, braço colado ao corpo.', 'Estique o cotovelo levando o halter para trás.', 'Só o antebraço se move.', 'Volte devagar até 90 graus.'],
 benchdip: ['Mãos no banco atrás do corpo, dedos para frente.', 'Desça dobrando os cotovelos até cerca de 90 graus.', 'Cotovelos apontando para trás.', 'Empurre de volta sem travar.'],
 abmach: ['Ajuste o banco para os pegadores ficarem na altura do peito.', 'Enrole o tronco para frente contraindo o abdômen.', 'Solte o ar ao descer.', 'Volte devagar.']
};
const LIB = {};
R.forEach(r => { LIB[r[0]] = { id: r[0], name: r[1], equip: r[2], sub: r[3], muscles: r[4], fig: r[5], img: r[6], level: r[7], tips: TIPS[r[0]] || null }; });
const NEAR = { sq: ['sumo', 'qiso'], sumo: ['sq', 'thrust'], qiso: ['sq'], hcurl: ['hinge'], hinge: ['hcurl', 'thrust'], thrust: ['gext', 'hinge'], gext: ['thrust'], abd: [], calf: [],
  vpull: ['row'], row: ['vpull'], rear: [], cpress: ['ipress'], ipress: ['cpress'], fly: ['cpress'], spress: [], lat: [], bi: [], tri: [], abs: ['core'], core: ['abs'], cardio: [] };
// nome na ficha -> exercício da biblioteca (do mais específico para o mais geral)
const MAP = [
 ['pés altos e afastados','lpwide'],['leg press','legpress'],['hack','hack'],['sumô','sumo'],['halter no peito','goblet'],['búlgaro','bulgaro'],['afundo','lunge'],
 ['extensora','legext'],['flexora sentada','seatcurl'],['cadeira flexora','seatcurl'],['flexora em pé','standcurl'],['mesa flexora','legcurl'],['stiff','stiffdb'],
 ['elevação pélvica','hipthrust'],['abdutora','abdmach'],['abdução na polia','cableabd'],['coice','kickcable'],
 ['panturrilha sentada','calfseat'],['panturrilha no leg press','calflp'],['panturrilha','calfstand'],
 ['pegada neutra','pullneutral'],['puxada','pulldown'],['remada baixa','seatrow'],['remada na máquina','rowmach'],['remada unilateral','onerow'],['remada curvada','bentdb'],
 ['crucifixo inverso','rearfly'],['voador','peckdeck'],['crucifixo','flydb'],
 ['supino inclinado na máquina','incmach'],['supino inclinado','incdb'],['supino reto na máquina','benchmach'],['supino','benchdb'],['flexão de braço','pushup'],
 ['desenvolvimento na máquina','pressmach'],['desenvolvimento','pressdb'],['elevação lateral na polia','latcable'],['elevação lateral','latdb'],
 ['rosca martelo','hammer'],['rosca scott','preacher'],['concentrada','concentr'],['rosca alternada','curlalt'],['rosca','curlbb'],
 ['tríceps na polia','pushrope'],['francês na polia','ohcable'],['francês','ohdb'],['testa','skull'],
 ['abdominal na polia','cablecrunch'],['abdominal','crunch'],['prancha','plank'],['elevação de pernas','legraise'],
 ['bike','bike'],['esteira','treadmill']
];
function find(name) { const n = (name || '').toLowerCase(); if (/^(dupla|circuito)/.test(n)) return null; for (const [k, id] of MAP) if (n.includes(k)) return LIB[id]; return null; }
function byName(name) { const n = (name || '').toLowerCase(); return Object.values(LIB).find(x => x.name.toLowerCase() === n) || null; }
/* alternativas: mesmo padrão primeiro; depois padrão próximo. Filtra nível e itens a evitar. */
function alternatives(orig, opts = {}) {
  if (!orig) return [];
  const avoid = (opts.avoid || []).map(s => s.toLowerCase()), maxLvl = opts.maxLevel || 2;
  const ok = x => x.id !== orig.id && x.name !== orig.name && x.level <= maxLvl && !avoid.some(a => (x.name + ' ' + x.equip).toLowerCase().includes(a)) && (!opts.notEquip || x.equip !== orig.equip);
  const same = Object.values(LIB).filter(x => x.sub === orig.sub && ok(x));
  const near = (NEAR[orig.sub] || []).flatMap(s => Object.values(LIB).filter(x => x.sub === s && ok(x)));
  const pick = [], eq = new Set([orig.equip]);
  // prioriza equipamentos diferentes do original (o original está ocupado/indisponível)
  same.sort((a, b) => (eq.has(a.equip) ? 1 : 0) - (eq.has(b.equip) ? 1 : 0));
  for (const x of same) { if (pick.length >= 4) break; pick.push(x); }
  for (const x of near) { if (pick.length >= Math.max(2, Math.min(4, pick.length + 1)) && pick.length >= 2) break; if (!pick.includes(x)) pick.push(x); }
  return pick.slice(0, 4);
}
window.EXLIB = { LIB, find, byName, alternatives, imgBase: 'ex/' };
})();
