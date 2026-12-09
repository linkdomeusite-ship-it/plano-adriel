/* Bonequinhos animados: esqueleto 2D com cinemática inversa (cotovelos e joelhos calculados).
   Cada padrão tem uma pose A e B; a animação vai e volta entre elas. */
(() => {
'use strict';
const L0 = { T: 46, U: 25, F: 23, H: 34, S: 33, Ft: 11, N: 15, R: 9.5 };
const G = 178; // linha do chão
const rad = a => a * Math.PI / 180;
const dir = a => [Math.cos(rad(a)), -Math.sin(rad(a))];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const len = v => Math.hypot(v[0], v[1]);

function ik(root, tgt, a, b, pref) {
  let v = [tgt[0] - root[0], tgt[1] - root[1]], d = len(v);
  const max = a + b - 0.01;
  if (d > max) { v = [v[0] / d * max, v[1] / d * max]; d = max; tgt = add(root, v); }
  if (d < 0.01) return [add(root, [0, a]), tgt];
  const base = Math.atan2(v[1], v[0]);
  const c = Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))), al = Math.acos(c);
  const m1 = [root[0] + a * Math.cos(base + al), root[1] + a * Math.sin(base + al)];
  const m2 = [root[0] + a * Math.cos(base - al), root[1] + a * Math.sin(base - al)];
  const p = pref || [1, 0], s1 = (m1[0] - root[0]) * p[0] + (m1[1] - root[1]) * p[1], s2 = (m2[0] - root[0]) * p[0] + (m2[1] - root[1]) * p[1];
  return [s1 >= s2 ? m1 : m2, tgt];
}

/* ---------- padrões ---------- */
const P = {};
const def = (id, o) => { P[id] = o; };
const FLOOR = ['rect', 20, 178, 160, 3, 1.5];

// ===== PERNAS =====
def('squat', { name: 'Agachamento hack', hl: ['thigh', 'glute'], T: 2.8,
  A: { hip: [96, 111], tor: 82, f: [108, 178], hr: [12, 6], eb: [0, 1] },
  B: { hip: [74, 142], tor: 62, f: [108, 178], hr: [12, 6], eb: [0, 1] },
  p: [['line', 50, 178, 86, 44, 5], ['rect', 94, 174, 34, 4, 2]], dp: ['padS'],
  tips: ['Pés na largura dos ombros, apoiados inteiros na plataforma.', 'Desça devagar até a coxa ficar paralela ou passar um pouco.', 'Joelhos apontam para o mesmo lado dos pés.', 'Costas e quadril sempre encostados no apoio.'],
  err: 'Tirar o calcanhar da plataforma ou deixar o joelho cair para dentro.' });
def('goblet', { name: 'Agachamento com halter no peito', hl: ['thigh', 'glute'], T: 2.8,
  A: { hip: [96, 111], tor: 86, f: [108, 178], hr: [16, 14], eb: [0, 1] },
  B: { hip: [76, 140], tor: 70, f: [108, 178], hr: [16, 14], eb: [0, 1] },
  p: [], dp: ['dbV'],
  tips: ['Segure o halter colado no peito, cotovelos para baixo.', 'Pés um pouco mais abertos que os ombros, pontas levemente para fora.', 'Desça sentando para trás, peito aberto.', 'Suba empurrando o chão com o pé inteiro.'],
  err: 'Curvar as costas ou deixar o halter afastar do corpo.' });
def('sumo', { name: 'Agachamento sumô', view: 'front', hl: ['thigh', 'glute'], T: 2.8,
  A: { hip: [100, 114], fL: [72, 178], fR: [128, 178], hrL: [13, 44], hrR: [-13, 44] },
  B: { hip: [100, 140], fL: [72, 178], fR: [128, 178], hrL: [13, 44], hrR: [-13, 44] },
  p: [['rect', 52, 178, 96, 4, 2]], dp: ['dbC'],
  tips: ['Pés bem afastados, pontas viradas para fora.', 'Joelhos abrem na direção das pontas dos pés.', 'Tronco reto, halter pendurado entre as pernas.', 'Aperte o glúteo ao subir.'],
  err: 'Joelhos fechando para dentro na subida.' });
def('legpress', { name: 'Leg press', hl: ['thigh', 'glute'], T: 3,
  A: { hip: [80, 150], tor: 132, f: [114, 116], kb: [0, -1], h: [92, 156], eb: [0, 1], fa: 45 },
  B: { hip: [80, 150], tor: 132, f: [127, 103], kb: [0, -1], h: [92, 156], eb: [0, 1], fa: 45 },
  p: [['line', 40, 116, 86, 160, 9], ['line', 70, 164, 110, 164, 8], ['line', 100, 172, 184, 88, 4]], dp: ['sled'],
  tips: ['Costas e quadril colados no encosto o tempo todo.', 'Pés na largura dos ombros, no meio da plataforma.', 'Desça até o joelho chegar perto de 90 graus.', 'Não trave o joelho totalmente na subida.'],
  err: 'Tirar o quadril do banco no final da descida.' });
def('legext', { name: 'Cadeira extensora', hl: ['thigh'], T: 2.4,
  A: { hip: [88, 128], tor: 96, f: [118, 170], kb: [1, -1], h: [84, 142], eb: [0, 1] },
  B: { hip: [88, 128], tor: 96, f: [154, 124], kb: [1, -1], h: [84, 142], eb: [0, 1] },
  p: [['rect', 62, 130, 60, 9, 3], ['line', 66, 132, 60, 72, 9], ['line', 92, 139, 92, 178, 5]], dp: ['padF'],
  tips: ['Costas apoiadas e quadril no fundo do banco.', 'O rolo fica logo acima do tornozelo.', 'Estique a perna inteira e segure 1 segundo em cima.', 'Desça devagar, sem deixar o peso bater.'],
  err: 'Jogar o peso com impulso ou tirar o quadril do banco.' });
def('legcurl', { name: 'Mesa flexora', hl: ['thigh'], T: 2.6,
  A: { hip: [76, 118], tor: 2, nk: 8, f: [10, 121], kb: [-1, 1], h: [150, 132], eb: [0, 1], fa: 270 },
  B: { hip: [76, 118], tor: 2, nk: 8, f: [44, 80], kb: [-1, 1], h: [150, 132], eb: [0, 1], fa: 200 },
  p: [['rect', 28, 125, 134, 8, 3], ['line', 40, 133, 40, 178, 5], ['line', 150, 133, 150, 178, 5]], dp: ['padF'],
  tips: ['Quadril colado no banco do começo ao fim.', 'O rolo fica logo acima do calcanhar.', 'Puxe trazendo o calcanhar em direção ao glúteo.', 'Volte devagar, controlando o peso.'],
  err: 'Levantar o quadril do banco para ajudar a subir.' });
def('seatcurl', { name: 'Cadeira flexora', hl: ['thigh'], T: 2.6,
  A: { hip: [88, 128], tor: 100, f: [154, 126], kb: [1, -1], h: [84, 142], eb: [0, 1] },
  B: { hip: [88, 128], tor: 100, f: [114, 168], kb: [1, -1], h: [84, 142], eb: [0, 1] },
  p: [['rect', 62, 130, 60, 9, 3], ['line', 66, 132, 58, 72, 9], ['line', 92, 139, 92, 178, 5]], dp: ['padF', 'padK'],
  tips: ['Joelho alinhado com o eixo da máquina.', 'Trave da coxa firme por cima dos joelhos.', 'Puxe o calcanhar para baixo e para trás.', 'Volte devagar até quase esticar.'],
  err: 'Soltar o peso rápido na volta.' });
def('hipthrust', { name: 'Elevação pélvica', hl: ['glute', 'thigh'], T: 2.6,
  A: { hip: [100, 160], tor: 153, f: [134, 178], kb: [0, -1], hh: [4, -7], eb: [0, 1] },
  B: { hip: [104, 126], tor: 192, f: [134, 178], kb: [0, -1], hh: [4, -7], eb: [0, 1] },
  p: [['rect', 14, 139, 42, 39, 5]], dp: ['plateHip'],
  tips: ['Parte de cima das costas apoiada no banco.', 'Pés firmes, canela na vertical quando o quadril sobe.', 'Suba até o corpo formar uma linha reta, do ombro ao joelho.', 'Aperte o glúteo 1 segundo lá em cima.'],
  err: 'Arquear a lombar em vez de subir com o glúteo.' });
def('abdmachine', { name: 'Cadeira abdutora', view: 'front', lens: { H: 22 }, hl: ['glute', 'thigh'], T: 2.4,
  A: { hip: [100, 122], fL: [88, 170], fR: [112, 170], hL: [78, 128], hR: [122, 128] },
  B: { hip: [100, 122], fL: [62, 166], fR: [138, 166], hL: [78, 128], hR: [122, 128] },
  p: [['rect', 72, 122, 56, 9, 3]], dp: ['padK'],
  tips: ['Sente com o quadril bem no fundo do banco.', 'Abra as pernas empurrando com a parte de fora dos joelhos.', 'Segure 1 segundo aberta.', 'Volte devagar, sem deixar as placas baterem.'],
  err: 'Usar impulso do tronco para abrir.' });
def('cableabd', { name: 'Abdução na polia', view: 'front', hl: ['glute'], T: 2.4,
  A: { hip: [100, 111], fL: [92, 178], fR: [108, 178], hL: [60, 96], hR: [118, 134] },
  B: { hip: [100, 111], fL: [92, 178], fR: [146, 168], hL: [60, 96], hR: [118, 134] },
  p: [['rect', 26, 50, 20, 128, 3], ['line', 58, 40, 58, 178, 4]], dp: ['cableFR:44,174'],
  tips: ['Fique de lado para a polia, tornozeleira na perna de fora.', 'Segure no aparelho e mantenha o tronco reto.', 'Leve a perna para o lado, sem girar o pé para cima.', 'Volte devagar até perto da outra perna.'],
  err: 'Inclinar o tronco para o lado para subir mais a perna.' });
def('kickback', { name: 'Coice na polia', hl: ['glute', 'thigh'], T: 2.4,
  A: { hip: [98, 112], tor: 64, f: [96, 176], f2: [104, 178], kb: [0, 1], kb2: [1, 0], h: [146, 100], eb: [0, 1] },
  B: { hip: [98, 112], tor: 64, f: [46, 136], f2: [104, 178], kb: [0, 1], kb2: [1, 0], h: [146, 100], eb: [0, 1] },
  p: [['rect', 8, 56, 18, 122, 3], ['line', 150, 40, 150, 178, 5]], dp: ['cableF:24,174'],
  tips: ['Tronco levemente inclinado, abdômen firme.', 'Leve a perna para trás e um pouco para cima.', 'O movimento sai do quadril, não da lombar.', 'Aperte o glúteo no fim e volte devagar.'],
  err: 'Arquear as costas para levar a perna mais alto.' });
def('bulgaro', { name: 'Afundo búlgaro', hl: ['thigh', 'glute'], T: 2.8,
  A: { hip: [96, 112], tor: 84, f: [120, 178], f2: [40, 138], kb: [1, 0], kb2: [0, 1], fa2: 200, hr: [2, 46], eb: [0, 1] },
  B: { hip: [90, 140], tor: 78, f: [120, 178], f2: [40, 138], kb: [1, 0], kb2: [0, 1], fa2: 200, hr: [2, 46], eb: [0, 1] },
  p: [['rect', 14, 140, 42, 38, 5]], dp: ['db'],
  tips: ['Peito do pé de trás apoiado no banco.', 'Pé da frente longe o bastante para o joelho não passar muito da ponta.', 'Desça reto, como um elevador.', 'Empurre o chão com o calcanhar da frente para subir.'],
  err: 'Pé da frente muito perto do banco.' });
def('calf', { name: 'Panturrilha', hl: ['shin'], T: 2,
  A: { hip: [100, 112], tor: 90, f: [104, 178], fa: 0, hr: [12, 8], eb: [0, 1] },
  B: { hip: [102, 103], tor: 90, f: [107, 169], fa: -45, hr: [12, 8], eb: [0, 1] },
  p: [['rect', 106, 178, 34, 6, 2]], dp: ['padS'],
  tips: ['Só a ponta do pé no degrau, calcanhar livre.', 'Desça o calcanhar até sentir alongar.', 'Suba o máximo que conseguir, na ponta dos pés.', 'Segure 1 segundo em cima.'],
  err: 'Fazer rápido e curtinho, sem amplitude.' });
def('stiff', { name: 'Stiff', hl: ['thigh', 'glute'], T: 3,
  A: { hip: [94, 113], tor: 90, f: [104, 178], hr: [4, 46], eb: [1, 0], kb: [1, 0] },
  B: { hip: [86, 112], tor: 18, f: [104, 178], hr: [2, 46], eb: [1, 0], kb: [1, 0] },
  p: [], dp: ['db'],
  tips: ['Joelhos levemente dobrados e fixos.', 'Empurre o quadril para trás, como se fosse fechar uma porta com o bumbum.', 'Peso desliza perto das pernas.', 'Costas retas: desça até sentir alongar atrás da coxa.'],
  err: 'Curvar a coluna para descer mais.' });
// ===== COSTAS =====
def('pulldown', { name: 'Puxada', hl: ['upper', 'ua'], T: 2.6,
  A: { hip: [92, 132], tor: 96, f: [130, 178], kb: [1, -1], hr: [10, -47], eb: [-1, 0] },
  B: { hip: [92, 132], tor: 100, f: [130, 178], kb: [1, -1], hr: [12, -2], eb: [-1, 1] },
  p: [['rect', 70, 134, 44, 8, 3], ['line', 160, 4, 160, 178, 6], ['line', 104, 6, 160, 6, 5]], dp: ['cable:104,6', 'bar', 'padK'],
  tips: ['Coxas firmes embaixo do apoio.', 'Peito aberto, tronco levemente inclinado para trás.', 'Puxe a barra até a parte de cima do peito, levando os cotovelos para baixo.', 'Volte devagar até esticar os braços.'],
  err: 'Puxar atrás da nuca ou jogar o corpo para trás.' });
def('seatrow', { name: 'Remada baixa', hl: ['upper', 'ua'], T: 2.6,
  A: { hip: [74, 148], tor: 94, f: [134, 160], kb: [0, -1], hr: [46, 8], eb: [0, 1] },
  B: { hip: [74, 148], tor: 92, f: [134, 160], kb: [0, -1], hr: [12, 20], eb: [-1, 0] },
  p: [['rect', 48, 150, 66, 8, 3], ['line', 142, 138, 142, 176, 4], ['rect', 174, 56, 18, 122, 3]], dp: ['cable:176,150', 'bar'],
  tips: ['Coluna reta, peito para frente.', 'Puxe o pegador até a barriga, cotovelos rentes ao corpo.', 'Junte as escápulas no final.', 'Estique os braços devagar, sem curvar as costas.'],
  err: 'Balançar o tronco para frente e para trás.' });
def('onerow', { name: 'Remada unilateral', hl: ['upper', 'ua'], T: 2.4,
  A: { hip: [66, 112], tor: 8, f: [80, 178], f2: [52, 178], hr: [0, 46], h2: [152, 128], eb: [-1, -1], eb2: [0, 1] },
  B: { hip: [66, 112], tor: 8, f: [80, 178], f2: [52, 178], hr: [-6, 14], h2: [152, 128], eb: [-1, -1], eb2: [0, 1] },
  p: [['rect', 140, 128, 44, 8, 3], ['line', 162, 136, 162, 178, 5]], dp: ['db'],
  tips: ['Uma mão apoiada no banco, costas retas.', 'Puxe o halter em direção ao quadril.', 'Cotovelo passa rente ao corpo.', 'Desça até esticar o braço.'],
  err: 'Girar o tronco para subir o peso.' });
def('bentrow', { name: 'Remada curvada', hl: ['upper', 'ua'], T: 2.4,
  A: { hip: [88, 113], tor: 28, f: [104, 178], hr: [0, 46], eb: [-1, -1] },
  B: { hip: [88, 113], tor: 28, f: [104, 178], hr: [-12, 12], eb: [-1, -1] },
  p: [], dp: ['db'],
  tips: ['Tronco inclinado para frente, costas retas.', 'Joelhos levemente dobrados.', 'Puxe os pesos até a barriga, cotovelos para trás.', 'Desça devagar.'],
  err: 'Arredondar as costas.' });
def('rearfly', { name: 'Crucifixo inverso', view: 'front', hl: ['shoulder', 'upper'], T: 2.4,
  A: { hip: [100, 112], fL: [90, 178], fR: [110, 178], hL: [95, 106], hR: [105, 106] },
  B: { hip: [100, 112], fL: [90, 178], fR: [110, 178], hL: [42, 80], hR: [158, 80] },
  p: [], dp: ['db'],
  tips: ['Tronco inclinado à frente (ou peito apoiado no aparelho).', 'Cotovelos levemente dobrados e fixos.', 'Abra os braços para os lados até a linha dos ombros.', 'Junte as escápulas e volte devagar.'],
  err: 'Usar peso demais e balançar o corpo.' });
// ===== PEITO =====
def('bench', { name: 'Supino reto', hl: ['upper', 'ua'], T: 2.6,
  A: { hip: [124, 140], tor: 180, f: [152, 178], kb: [0, -1], hr: [0, -46], eb: [0, 1] },
  B: { hip: [124, 140], tor: 180, f: [152, 178], kb: [0, -1], hr: [6, -8], eb: [0, 1] },
  p: [['rect', 44, 146, 96, 8, 3], ['line', 56, 154, 56, 178, 5], ['line', 128, 154, 128, 178, 5]], dp: ['db'],
  tips: ['Deite com os olhos embaixo da barra (ou dos pesos).', 'Escápulas juntas e pés firmes no chão.', 'Desça até perto do peito, cotovelos a uns 45 graus.', 'Empurre para cima sem travar os cotovelos.'],
  err: 'Tirar o quadril do banco para empurrar.' });
def('incline', { name: 'Supino inclinado', hl: ['upper', 'ua'], T: 2.6,
  A: { hip: [116, 146], tor: 150, f: [152, 178], kb: [0, -1], hr: [12, -44], eb: [0, 1] },
  B: { hip: [116, 146], tor: 150, f: [152, 178], kb: [0, -1], hr: [10, -6], eb: [0, 1] },
  p: [['line', 64, 114, 116, 150, 9], ['rect', 100, 148, 40, 8, 3], ['line', 120, 156, 120, 178, 5]], dp: ['db'],
  tips: ['Banco inclinado entre 30 e 45 graus.', 'Escápulas juntas, peito aberto.', 'Desça os pesos até a altura do peito.', 'Empurre para cima e um pouco para dentro.'],
  err: 'Deixar os cotovelos muito abertos, na linha dos ombros.' });
def('fly', { name: 'Crucifixo / voador', view: 'front', lens: { H: 22 }, hl: ['upper'], T: 2.6,
  A: { hip: [100, 128], fL: [90, 176], fR: [110, 176], hL: [46, 78], hR: [154, 78], eL: [0, 1], eR: [0, 1] },
  B: { hip: [100, 128], fL: [90, 176], fR: [110, 176], hL: [94, 86], hR: [106, 86], eL: [0, 1], eR: [0, 1] },
  p: [['rect', 76, 128, 48, 9, 3]], dp: ['handV'],
  tips: ['Costas encostadas, peito aberto.', 'Cotovelos levemente dobrados o tempo todo.', 'Feche os braços como se fosse abraçar uma árvore.', 'Abra devagar até sentir alongar o peito.'],
  err: 'Abrir demais e forçar o ombro.' });
def('pushup', { name: 'Flexão de braço', hl: ['upper', 'ua'], T: 2.2,
  A: { hip: [94, 140], tor: 14, f: [34, 168], fa: -60, h: [140, 176], eb: [-1, -1] },
  B: { hip: [96, 156], tor: 4, f: [34, 168], fa: -60, h: [140, 176], eb: [-1, -1] },
  p: [FLOOR],
  tips: ['Mãos um pouco mais abertas que os ombros.', 'Corpo em linha reta, abdômen firme.', 'Desça o peito até perto do chão.', 'Se precisar, apoie os joelhos.'],
  err: 'Deixar o quadril cair.' });
// ===== OMBROS =====
def('press', { name: 'Desenvolvimento', view: 'front', lens: { H: 22 }, hl: ['shoulder', 'ua'], T: 2.6,
  A: { hip: [100, 126], fL: [88, 176], fR: [112, 176], hL: [74, 66], hR: [126, 66], eL: [-1, 1], eR: [1, 1] },
  B: { hip: [100, 126], fL: [88, 176], fR: [112, 176], hL: [88, 34], hR: [112, 34], eL: [-1, 1], eR: [1, 1] },
  p: [['rect', 74, 126, 52, 9, 3], ['line', 100, 40, 100, 126, 8]], dp: ['db'],
  tips: ['Costas encostadas no banco.', 'Comece com as mãos na altura das orelhas.', 'Empurre para cima sem travar os cotovelos.', 'Desça devagar até a altura das orelhas.'],
  err: 'Arquear muito a lombar para empurrar.' });
def('lateral', { name: 'Elevação lateral', view: 'front', hl: ['shoulder'], T: 2.4,
  A: { hip: [100, 112], fL: [90, 178], fR: [110, 178], hL: [82, 112], hR: [118, 112], eL: [-1, 1], eR: [1, 1] },
  B: { hip: [100, 112], fL: [90, 178], fR: [110, 178], hL: [40, 72], hR: [160, 72], eL: [-1, 1], eR: [1, 1] },
  p: [], dp: ['db'],
  tips: ['Cotovelos levemente dobrados.', 'Suba os braços para os lados até a altura dos ombros.', 'Imagine que está derramando uma jarra no topo.', 'Desça devagar, sem encostar o peso no corpo.'],
  err: 'Usar impulso do corpo ou subir acima dos ombros.' });
// ===== BRAÇOS =====
def('curl', { name: 'Rosca direta', hl: ['ua'], T: 2.2,
  A: { hip: [96, 112], tor: 90, f: [102, 178], hr: [3, 46], eb: [-0.3, 1] },
  B: { hip: [96, 112], tor: 90, f: [102, 178], hr: [14, 4], eb: [-0.3, 1] },
  p: [], dp: ['db'],
  tips: ['Cotovelos colados ao lado do corpo.', 'Suba o peso dobrando só o cotovelo.', 'Aperte o bíceps lá em cima.', 'Desça devagar até esticar.'],
  err: 'Balançar o corpo para subir o peso.' });
def('hammer', { name: 'Rosca martelo', hl: ['ua', 'fa'], T: 2.2,
  A: { hip: [96, 112], tor: 90, f: [102, 178], hr: [3, 46], eb: [-0.3, 1] },
  B: { hip: [96, 112], tor: 90, f: [102, 178], hr: [14, 4], eb: [-0.3, 1] },
  p: [], dp: ['dbV'],
  tips: ['Palmas das mãos viradas uma para a outra.', 'Cotovelos fixos ao lado do corpo.', 'Suba até perto do ombro.', 'Desça devagar.'],
  err: 'Abrir os cotovelos para frente.' });
def('preacher', { name: 'Rosca Scott', hl: ['ua'], T: 2.4,
  A: { hip: [90, 118], tor: 96, f: [118, 178], kb: [1, -1], hr: [36, 32], eb: [1, 1] },
  B: { hip: [90, 118], tor: 96, f: [118, 178], kb: [1, -1], hr: [16, -8], eb: [1, 1] },
  p: [['line', 96, 80, 124, 108, 9], ['rect', 66, 120, 44, 8, 3], ['line', 110, 108, 110, 178, 5]], dp: ['db'],
  tips: ['Parte de trás do braço apoiada no banco Scott.', 'Suba até perto do ombro.', 'Desça devagar até quase esticar.', 'Não tire o braço do apoio.'],
  err: 'Esticar e soltar o peso de uma vez no final.' });
def('pushdown', { name: 'Tríceps na polia', hl: ['ua'], T: 2.2,
  A: { hip: [94, 112], tor: 86, f: [100, 178], hr: [16, 10], eb: [-0.3, 1] },
  B: { hip: [94, 112], tor: 86, f: [100, 178], hr: [6, 46], eb: [-0.3, 1] },
  p: [['line', 156, 8, 156, 178, 6], ['line', 116, 8, 156, 8, 5]], dp: ['cable:118,8'],
  tips: ['Cotovelos colados ao corpo e parados.', 'Empurre para baixo até esticar os braços.', 'Com corda, abra as mãos no final.', 'Volte devagar até a altura do peito.'],
  err: 'Mexer os cotovelos para frente e para trás.' });
def('overhead', { name: 'Tríceps francês', hl: ['ua'], T: 2.4,
  A: { hip: [96, 112], tor: 90, f: [102, 178], hr: [-10, -14], eb: [0, -1] },
  B: { hip: [96, 112], tor: 90, f: [102, 178], hr: [4, -47], eb: [0, -1] },
  p: [], dp: ['db'],
  tips: ['Cotovelos apontando para cima, perto da cabeça.', 'Desça o peso atrás da cabeça.', 'Estique os braços para cima.', 'Abdômen firme para não arquear.'],
  err: 'Abrir os cotovelos para os lados.' });
def('skull', { name: 'Tríceps testa', hl: ['ua'], T: 2.4,
  A: { hip: [124, 140], tor: 180, f: [152, 178], kb: [0, -1], hr: [0, -46], eb: [0, -1] },
  B: { hip: [124, 140], tor: 180, f: [152, 178], kb: [0, -1], hr: [-20, -18], eb: [0, -1] },
  p: [['rect', 44, 146, 96, 8, 3], ['line', 56, 154, 56, 178, 5], ['line', 128, 154, 128, 178, 5]], dp: ['db'],
  tips: ['Braços apontando para o teto.', 'Dobre só o cotovelo, levando o peso para perto da testa.', 'Cotovelos parados e fechados.', 'Estique de volta sem travar.'],
  err: 'Mexer o ombro junto com o cotovelo.' });
// ===== ABDÔMEN =====
def('crunch', { name: 'Abdominal', hl: ['lower'], T: 2.2,
  A: { hip: [106, 168], tor: 180, f: [138, 176], kb: [0, -1], hl: [12, 2], eb: [1, -1], fa: 0 },
  B: { hip: [106, 168], tor: 150, f: [138, 176], kb: [0, -1], hl: [12, 2], eb: [1, -1], fa: 0 },
  p: [['rect', 26, 176, 140, 4, 2]],
  tips: ['Joelhos dobrados e pés no chão.', 'Mãos atrás da cabeça, sem puxar o pescoço.', 'Suba enrolando o tronco, tirando as escápulas do chão.', 'Solte o ar na subida.'],
  err: 'Puxar a cabeça com as mãos.' });
def('cablecrunch', { name: 'Abdominal na polia', hl: ['lower'], T: 2.4,
  A: { hip: [100, 138], tor: 86, f: [70, 178], kb: [1, 1], fa: 180, hl: [14, 8], eb: [1, 1] },
  B: { hip: [100, 138], tor: 26, f: [70, 178], kb: [1, 1], fa: 180, hl: [14, 8], eb: [1, 1] },
  p: [['line', 156, 8, 156, 178, 6], ['line', 112, 8, 156, 8, 5], ['rect', 60, 178, 70, 4, 2]], dp: ['cable:114,8'],
  tips: ['Ajoelhado, corda segura ao lado da cabeça.', 'Quadril parado.', 'Desça enrolando o tronco, levando os cotovelos em direção às coxas.', 'Volte devagar.'],
  err: 'Sentar para trás e puxar com os braços.' });
def('plank', { name: 'Prancha', hl: ['lower'], T: 3.4,
  A: { hip: [92, 150], tor: 6, f: [28, 172], fa: -60, h: [162, 176], eb: [-1, 1] },
  B: { hip: [92, 147], tor: 6, f: [28, 172], fa: -60, h: [162, 176], eb: [-1, 1] },
  p: [FLOOR],
  tips: ['Cotovelos embaixo dos ombros.', 'Corpo em linha reta, da cabeça aos pés.', 'Aperte o abdômen e o glúteo.', 'Respire normalmente.'],
  err: 'Deixar o quadril cair ou subir demais.' });
def('legraise', { name: 'Elevação de pernas', hl: ['lower'], T: 2.6,
  A: { hip: [100, 170], tor: 180, f: [166, 172], kb: [1, 0], h: [98, 176], eb: [0, 1], fa: 0 },
  B: { hip: [100, 170], tor: 180, f: [108, 104], kb: [1, 0], h: [98, 176], eb: [0, 1], fa: 0 },
  p: [['rect', 26, 176, 150, 4, 2]],
  tips: ['Deitado, mãos embaixo do quadril.', 'Pernas esticadas e juntas.', 'Suba até formar 90 graus com o tronco.', 'Desça devagar sem encostar os pés no chão.'],
  err: 'Tirar a lombar do chão.' });
// ===== CARDIO =====
def('bike', { name: 'Bike', hl: ['thigh'], T: 1.1, loop: true,
  A: { hip: [90, 116], tor: 70, h: [130, 96], eb: [0, 1], kb: [1, -1], fa: 0,
       f: { c: [112, 160], rx: 15, ry: 15, ph: 0 }, f2: { c: [112, 160], rx: 15, ry: 15, ph: 180 } },
  p: [['line', 90, 120, 112, 160, 6], ['line', 112, 160, 132, 92, 5], ['rect', 76, 176, 80, 4, 2], ['circ', 140, 156, 18], ['rect', 78, 112, 24, 6, 3]],
  tips: ['Banco na altura do quadril: perna quase esticada embaixo.', 'Tronco firme, sem balançar.', 'No tiro: pedale forte por 30 s.', 'Na recuperação: pedale leve por 1 min.'],
  err: 'Banco muito baixo, forçando o joelho.' });
def('treadmill', { name: 'Esteira', hl: ['thigh', 'shin'], T: 1.2, loop: true,
  A: { hip: [100, 110], tor: 90, eb: [-1, 1], eb2: [-1, 1], kb: [1, 0], kb2: [1, 0],
       f: { c: [102, 171], rx: 18, ry: 6, ph: 0 }, f2: { c: [102, 171], rx: 18, ry: 6, ph: 180 },
       h: { c: [104, 136], rx: 12, ry: 3, ph: 180 }, h2: { c: [104, 136], rx: 12, ry: 3, ph: 0 } },
  p: [['rect', 56, 178, 110, 6, 3], ['line', 160, 178, 170, 96, 5], ['line', 150, 96, 176, 96, 5]],
  tips: ['Passos firmes, tronco reto.', 'Na subida, não segure no apoio.', 'Ritmo em que dá para falar, mas cansa.', 'Hidrate-se.'],
  err: 'Segurar no corrimão e jogar o peso nos braços.' });

/* ---------- mapa nome → padrão ---------- */
const MAP = [
  ['circuito', ['goblet', 'pushup', 'bentrow', 'plank']], ['dupla 1', ['curl', 'pushdown']], ['dupla 2', ['hammer', 'overhead']],
  ['abdominal na polia', 'cablecrunch'], ['abdominal', 'crunch'], ['prancha', 'plank'], ['elevação de pernas', 'legraise'],
  ['hack', 'squat'], ['sumô', 'sumo'], ['halter no peito', 'goblet'], ['búlgaro', 'bulgaro'], ['afundo', 'bulgaro'],
  ['leg press', 'legpress'], ['extensora', 'legext'], ['flexora sentada', 'seatcurl'], ['flexora', 'legcurl'],
  ['abdução na polia', 'cableabd'], ['abdutora', 'abdmachine'], ['coice', 'kickback'], ['elevação pélvica', 'hipthrust'],
  ['panturrilha', 'calf'], ['stiff', 'stiff'],
  ['puxada', 'pulldown'], ['remada baixa', 'seatrow'], ['remada na máquina', 'seatrow'], ['remada unilateral', 'onerow'], ['remada curvada', 'bentrow'],
  ['crucifixo inverso', 'rearfly'], ['crucifixo', 'fly'], ['supino inclinado', 'incline'], ['supino', 'bench'], ['flexão', 'pushup'],
  ['desenvolvimento', 'press'], ['elevação lateral', 'lateral'],
  ['rosca martelo', 'hammer'], ['rosca scott', 'preacher'], ['rosca concentrada', 'preacher'], ['rosca', 'curl'],
  ['tríceps na polia', 'pushdown'], ['francês', 'overhead'], ['testa', 'skull'],
  ['bike', 'bike'], ['esteira', 'treadmill']
];
function demosFor(name) {
  const n = name.toLowerCase();
  for (const [k, v] of MAP) if (n.includes(k)) return Array.isArray(v) ? v : [v];
  return [];
}

/* ---------- pose ---------- */
function evalSpec(v, th) {
  if (v && typeof v === 'object' && !Array.isArray(v) && v.c) { const a = th + rad(v.ph || 0); return [v.c[0] + (v.rx ?? v.r) * Math.cos(a), Math.min(G, v.c[1] + (v.ry ?? v.r) * Math.sin(a))]; }
  return v;
}
function lerpKF(A, B, t, th) {
  const o = {};
  for (const k in A) {
    const a = A[k], b = B ? B[k] : undefined;
    if (typeof a === 'number') o[k] = b == null ? a : a + (b - a) * t;
    else if (Array.isArray(a)) o[k] = b ? a.map((x, i) => x + (b[i] - x) * t) : a.slice();
    else o[k] = evalSpec(a, th);
  }
  return o;
}
function poseSide(k, Ls) {
  const H = k.hip, d = dir(k.tor), S = add(H, d, Ls.T), perp = [-d[1], d[0]];
  const head = add(S, dir(k.tor + (k.nk || 0)), Ls.N);
  const handOf = (h, hr, hl, hh) => h || (hr ? add(S, hr) : hl ? add(add(S, d, hl[0]), perp, hl[1]) : hh ? add(H, hh) : add(S, [4, 46]));
  const hand = handOf(k.h, k.hr, k.hl, k.hh), hand2 = handOf(k.h2, k.hr2, k.hl2, k.hh2) || hand;
  const foot = k.f, foot2 = k.f2 || k.f;
  const [E, Hd] = ik(S, hand, Ls.U, Ls.F, k.eb || [0, 1]);
  const [E2, Hd2] = ik(S, k.h2 || k.hr2 || k.hl2 || k.hh2 ? hand2 : hand, Ls.U, Ls.F, k.eb2 || k.eb || [0, 1]);
  const [K, An] = ik(H, foot, Ls.H, Ls.S, k.kb || [1, 0]);
  const [K2, An2] = ik(H, foot2, Ls.H, Ls.S, k.kb2 || k.kb || [1, 0]);
  const toe = add(An, dir(k.fa ?? 0), Ls.Ft), toe2 = add(An2, dir(k.fa2 ?? k.fa ?? 0), Ls.Ft);
  return { side: true, H, S, head, E, Hd, E2, Hd2, K, An, K2, An2, toe, toe2, tor: k.tor };
}
function poseFront(k, Ls) {
  const H = k.hip, S = [H[0], H[1] - Ls.T], head = [S[0], S[1] - Ls.N];
  const SL = [S[0] - 15, S[1] + 3], SR = [S[0] + 15, S[1] + 3], HL = [H[0] - 9, H[1]], HR = [H[0] + 9, H[1]];
  const hL = k.hL || add(SL, k.hrL || [-2, 46]), hR = k.hR || add(SR, k.hrR || [2, 46]);
  const [EL, HdL] = ik(SL, hL, Ls.U, Ls.F, k.eL || [-1, 1]), [ER, HdR] = ik(SR, hR, Ls.U, Ls.F, k.eR || [1, 1]);
  const [KL, AnL] = ik(HL, k.fL, Ls.H, Ls.S, k.kL || [-1, 0]), [KR, AnR] = ik(HR, k.fR, Ls.H, Ls.S, k.kR || [1, 0]);
  return { side: false, H, S, head, SL, SR, HL, HR, EL, HdL, ER, HdR, KL, AnL, KR, AnR };
}

/* ---------- desenho ---------- */
const f1 = n => n.toFixed(1);
const pl = (pts, w, col, op = 1) => `<polyline points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ''}/>`;
const ln = (a, b, w, col, op) => pl([a, b], w, col, op);
const ci = (c, r, col, extra = '') => `<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="${r}" fill="${col}"${extra}/>`;
const BODY = 'var(--fig)', ACC = 'var(--acc)', PROP = 'var(--prop)', FAR = 0.38;

function staticProps(p) {
  return (p.p || []).map(s => {
    if (s[0] === 'rect') return `<rect x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="${s[5] || 0}" fill="${PROP}"/>`;
    if (s[0] === 'line') return ln([s[1], s[2]], [s[3], s[4]], s[5], PROP);
    if (s[0] === 'circ') return `<circle cx="${s[1]}" cy="${s[2]}" r="${s[3]}" fill="none" stroke="${PROP}" stroke-width="5"/>`;
    return '';
  }).join('');
}
function dynProps(p, q) {
  let o = '';
  const hands = q.side ? [q.Hd] : [q.HdL, q.HdR];
  for (const d of p.dp || []) {
    const [kind, arg] = d.split(':');
    if (kind === 'db') hands.forEach(h => { o += `<rect x="${f1(h[0] - 9)}" y="${f1(h[1] - 3)}" width="18" height="6" rx="3" fill="var(--steel)"/><rect x="${f1(h[0] - 11)}" y="${f1(h[1] - 6)}" width="5" height="12" rx="2" fill="var(--steel)"/><rect x="${f1(h[0] + 6)}" y="${f1(h[1] - 6)}" width="5" height="12" rx="2" fill="var(--steel)"/>`; });
    else if (kind === 'dbV') hands.forEach(h => { o += `<rect x="${f1(h[0] - 3)}" y="${f1(h[1] - 10)}" width="6" height="20" rx="3" fill="var(--steel)"/><rect x="${f1(h[0] - 6)}" y="${f1(h[1] - 12)}" width="12" height="5" rx="2" fill="var(--steel)"/><rect x="${f1(h[0] - 6)}" y="${f1(h[1] + 7)}" width="12" height="5" rx="2" fill="var(--steel)"/>`; });
    else if (kind === 'dbC') { const c = [(q.HdL[0] + q.HdR[0]) / 2, (q.HdL[1] + q.HdR[1]) / 2 + 8]; o += `<rect x="${f1(c[0] - 4)}" y="${f1(c[1] - 12)}" width="8" height="24" rx="3" fill="var(--steel)"/><rect x="${f1(c[0] - 9)}" y="${f1(c[1] + 8)}" width="18" height="7" rx="3" fill="var(--steel)"/>`; }
    else if (kind === 'bar') hands.forEach(h => { o += ci(h, 4.5, 'var(--steel)'); });
    else if (kind === 'plateHip') o += ci([q.H[0], q.H[1] - 9], 13, 'var(--steel)', ' opacity=".9"') + ci([q.H[0], q.H[1] - 9], 3, 'var(--bg2)');
    else if (kind === 'cable') { const a = arg.split(',').map(Number); o += ln(a, q.Hd, 1.6, 'var(--steel)') + ci(a, 3, 'var(--steel)'); }
    else if (kind === 'cableF') { const a = arg.split(',').map(Number); o += ln(a, q.An, 1.6, 'var(--steel)') + ci(a, 3, 'var(--steel)'); }
    else if (kind === 'cableFR') { const a = arg.split(',').map(Number); o += ln(a, q.AnR, 1.6, 'var(--steel)') + ci(a, 3, 'var(--steel)'); }
    else if (kind === 'padS') o += ci(add(q.S, [2, -3]), 6, PROP);
    else if (kind === 'padF') o += ci(q.An, 6.5, PROP);
    else if (kind === 'padK') { if (q.side) o += ci(add(q.K, [0, -9]), 6, PROP); else { o += ci(add(q.KL, [-7, 0]), 6, PROP) + ci(add(q.KR, [7, 0]), 6, PROP); } }
    else if (kind === 'handV') [q.HdL, q.HdR].forEach(h => { o += ln([h[0], h[1] - 12], [h[0], h[1] + 12], 6, PROP); });
    else if (kind === 'sled') { const a = q.An, u = dir(135); o += ln(add(a, u, 18), add(a, u, -18), 7, PROP); }
  }
  return o;
}
function draw(id, time) {
  const p = P[id]; if (!p) return '';
  const Ls = Object.assign({}, L0, p.lens || {});
  const T = p.T || 2.6, th = 2 * Math.PI * (time / T);
  const t = p.loop ? 0 : (1 - Math.cos(th)) / 2;
  const k = lerpKF(p.A, p.B, t, th);
  const hl = new Set(p.hl || []);
  const col = part => hl.has(part) ? ACC : BODY;
  let o = staticProps(p);
  if (p.view === 'front') {
    const q = poseFront(k, Ls);
    o += `<ellipse cx="${f1(q.H[0])}" cy="${G + 1}" rx="34" ry="3.5" fill="var(--shadow)"/>`;
    // pernas
    o += pl([q.HL, q.KL, q.AnL], 10, col('thigh')) + pl([q.HR, q.KR, q.AnR], 10, col('thigh'));
    if (hl.has('shin')) o += pl([q.KL, q.AnL], 10, ACC) + pl([q.KR, q.AnR], 10, ACC);
    o += ln(q.AnL, add(q.AnL, [-8, 1]), 8, BODY) + ln(q.AnR, add(q.AnR, [8, 1]), 8, BODY);
    // tronco
    o += `<path d="M${f1(q.SL[0] - 3)} ${f1(q.SL[1] - 2)} L${f1(q.SR[0] + 3)} ${f1(q.SR[1] - 2)} L${f1(q.HR[0] + 3)} ${f1(q.HR[1] + 2)} L${f1(q.HL[0] - 3)} ${f1(q.HL[1] + 2)} Z" fill="${hl.has('upper') ? ACC : BODY}" stroke="${hl.has('upper') ? ACC : BODY}" stroke-width="8" stroke-linejoin="round"/>`;
    if (hl.has('glute')) o += ci(q.HL, 6, ACC) + ci(q.HR, 6, ACC);
    if (hl.has('lower')) o += `<rect x="${f1(q.H[0] - 9)}" y="${f1(q.H[1] - 22)}" width="18" height="20" rx="6" fill="${ACC}"/>`;
    o += ln(q.S, q.head, 6, BODY) + ci(q.head, Ls.R, BODY);
    o += pl([q.SL, q.EL, q.HdL], 8, col('ua')) + pl([q.SR, q.ER, q.HdR], 8, col('ua'));
    if (hl.has('shoulder')) o += ci(q.SL, 6.5, ACC) + ci(q.SR, 6.5, ACC);
    o += dynProps(p, q);
  } else {
    const q = poseSide(k, Ls);
    o += `<ellipse cx="${f1((q.An[0] + q.An2[0]) / 2)}" cy="${G + 1}" rx="30" ry="3.5" fill="var(--shadow)"/>`;
    // membros de trás
    o += pl([q.H, q.K2, q.An2, q.toe2], 10, BODY, FAR) + pl([q.S, q.E2, q.Hd2], 8, BODY, FAR);
    // tronco
    const mid = add(q.H, dir(q.tor), Ls.T * 0.5);
    o += ln(q.H, q.S, 13, BODY);
    if (hl.has('upper')) o += ln(mid, q.S, 13, ACC);
    if (hl.has('lower')) o += ln(q.H, mid, 13, ACC);
    if (hl.has('glute')) o += ci(add(q.H, [-dir(q.tor)[1] * -4, dir(q.tor)[0] * -4]), 8, ACC);
    o += ln(q.S, add(q.S, dir(q.tor + (k.nk || 0)), 6), 6, BODY) + ci(q.head, Ls.R, BODY);
    // perna da frente
    o += pl([q.H, q.K], 10, col('thigh')) + pl([q.K, q.An], 10, col('shin')) + ln(q.An, q.toe, 8, BODY);
    o += dynProps(p, q);
    // braço da frente
    o += pl([q.S, q.E], 8, col('ua')) + pl([q.E, q.Hd], 8, col('fa'));
    if (hl.has('shoulder')) o += ci(q.S, 6.5, ACC);
  }
  return o;
}

window.FIG = { P, demosFor, draw };
})();
