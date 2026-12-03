const pptxgen = require('pptxgenjs');
const { applyTheme } = require('/root/.claude/skills/synced/23b3dbc9-aeb0-4ec3-84a7-9c0e0e7fe326_a0cd5fc3-2c65-47bd-9667-72396ed5d992/pptx/scripts/apply_theme.js');
const THEME = { name: 'Biblioteca Viva', headFontFace: 'Cambria', bodyFontFace: 'Calibri',
  colors: { dk1: '18303A', lt1: 'FFFFFF', dk2: '4D6470', lt2: 'EEF1F0', accent1: '1F6F78', accent2: 'C2412F', accent3: '8A5A00', accent4: 'FFF1D1', accent5: 'FBE5E1', accent6: 'E1EFEF', hlink: '1F6F78', folHlink: '6B4C9A' } };
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pres.title = 'Biblioteca Viva – Aplicativo da Biblioteca';
pres.author = 'Projeto Biblioteca Viva';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const W = 13.333, M = 0.7;
const SP = ['1F6F78','C0612B','6B4C9A','3F7F4F','B23A48','C08A1E','2E5E8C','7FD0D6'];

pres.defineSlideMaster({ title: 'CAPA', background: { color: C.text1 }, objects: [
  { placeholder: { options: { name: 'eyebrow', type: 'body', x: M, y: 1.6, w: 7.4, h: 0.5, fontSize: 20, bold: true, color: '7FD0D6', margin: 0 }, text: '' } },
  { placeholder: { options: { name: 'title', type: 'title', x: M, y: 2.15, w: 7.4, h: 2.3, fontFace: 'Cambria', fontSize: 44, bold: true, color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
  { placeholder: { options: { name: 'sub', type: 'body', x: M, y: 4.75, w: 7.0, h: 1.4, fontSize: 20, color: 'BFD8D5', valign: 'top', margin: 0 }, text: '' } } ] });
for (const [name, bg] of [['CONTEUDO', C.background1], ['CONTEUDO_ALT', C.background2]]) {
  pres.defineSlideMaster({ title: name, background: { color: bg }, slideNumber: { x: W - 1.1, y: 6.95, w: 0.5, h: 0.3, fontSize: 11, color: C.text2, align: 'right' }, objects: [
    { placeholder: { options: { name: 'eyebrow', type: 'body', x: M, y: 0.5, w: 11, h: 0.4, fontSize: 16, bold: true, color: C.accent1, margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.9, w: 11.9, h: 0.9, fontFace: 'Cambria', fontSize: 36, bold: true, color: C.text1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
    { text: { text: 'Projeto Biblioteca Viva', options: { x: M, y: 6.95, w: 5, h: 0.3, fontSize: 11, color: C.text2, margin: 0 } } } ] });
}
let n = 0;
const slide = (master, sec, eyebrow, title, notes) => {
  const s = pres.addSlide({ masterName: master, sectionTitle: sec });
  s.addText(eyebrow, { placeholder: 'eyebrow' }); s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes); return s;
};
const spine = (s, x, y, color, h = 0.55) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 0.22, h, fill: { color }, rectRadius: 0.04, line: { type: 'none' }, objectName: 'Lombada' });
const card = (s, x, y, w, h, fill, color, title, body, extra) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, rectRadius: 0.18, line: { type: 'none' }, objectName: 'Cartão ' + title });
  let ty = y + 0.35;
  if (extra) { s.addText(extra, { x: x + 0.35, y: ty, w: w - 0.7, h: 0.8, fontFace: 'Cambria', fontSize: 44, bold: true, color: C.accent1, margin: 0, isTextBox: true }); ty += 0.95; }
  else { spine(s, x + 0.35, ty, color); ty += 0.75; }
  s.addText(title, { x: x + 0.35, y: ty, w: w - 0.7, h: 0.5, fontFace: 'Cambria', fontSize: 22, bold: true, color: C.text1, margin: 0, isTextBox: true });
  s.addText(body, { x: x + 0.35, y: ty + 0.6, w: w - 0.7, h: h - (ty - y) - 0.9, fontSize: 16, color: C.text2, valign: 'top', margin: 0, isTextBox: true });
};
const cards = (s, items, fill, opts = {}) => {
  const gap = 0.35, y = opts.y || 2.2, h = opts.h || (items.length===3 ? 3.6 : 4.3), w = (W - 2 * M - gap * (items.length - 1)) / items.length;
  items.forEach((it, i) => card(s, M + i * (w + gap), y, w, h, fill, SP[i * 2 % SP.length], it[0], it[1], it[2]));
};

// 1 Capa
pres.addSection({ title: 'Abertura' });
let s = pres.addSlide({ masterName: 'CAPA', sectionTitle: 'Abertura' });
s.addText('Projeto Biblioteca Viva', { placeholder: 'eyebrow' });
s.addText('Um aplicativo para a nossa biblioteca', { placeholder: 'title' });
s.addText([{ text: 'Consulta ao acervo, empréstimos e avisos de devolução no celular do aluno. Apresentação do protótipo inicial.', options: { breakLine: true } }, { text: ' ', options: { breakLine: true } }, { text: 'Profa. Lucilene Ledesma', options: { color: 'FFFFFF', bold: true } }], { placeholder: 'sub' });
[3.0, 3.8, 2.6, 4.3, 3.4, 4.0, 2.9, 3.6].forEach((h, i) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.6 + i * 0.52, y: 7.5 - h, w: 0.42, h, fill: { color: SP[i] }, rectRadius: 0.06, line: { type: 'none' }, objectName: 'Livro na estante' }));
s.addNotes('O aplicativo é uma das ações previstas no projeto Biblioteca Viva. Hoje mostramos só o protótipo, para aprovação da ideia; a programação vem nas próximas etapas.');

// 2 Por que
pres.addSection({ title: 'Por que um aplicativo' });
s = slide('CONTEUDO', 'Por que um aplicativo', 'Por que um aplicativo', 'Mais leitura, com acervo visível e livros que voltam',
  'O projeto já prevê a criação de um aplicativo para consulta do acervo, com empréstimo e notificações, em parceria com o curso técnico de Inteligência Artificial.');
cards(s, [['Acervo visível', 'O aluno descobre, pelo celular, que livros existem e quais estão disponíveis, sem precisar ir até a estante.'],
  ['Mais empréstimos', 'Estimular o empréstimo e a frequência à biblioteca é um dos objetivos específicos do projeto.'],
  ['Livros que voltam', 'Avisos automáticos antes do prazo reduzem atrasos e mantêm os livros circulando entre as turmas.']], C.background2);

// 3 Funções
pres.addSection({ title: 'O aplicativo' });
s = slide('CONTEUDO_ALT', 'O aplicativo', 'O que o aplicativo faz', 'Quatro telas principais', 'Mostrar cada tela no protótipo ao vivo.');
cards(s, [['Login', 'Aluno entra com a matrícula; a bibliotecária, com o usuário da equipe.', '1'],
  ['Acervo', 'Busca por título ou autor, filtros por gênero e exemplares livres.', '2'],
  ['Empréstimos', 'Pedido de empréstimo, reserva, data de devolução e renovação.', '3'],
  ['Avisos', 'Notificações de prazo e de atraso, no aplicativo e no celular.', '4']], C.background1);

// 4 Avisos
s = slide('CONTEUDO', 'O aplicativo', 'Como o aluno é avisado', 'Uma contagem regressiva até a devolução',
  'No protótipo, use o controle "Simular a passagem dos dias" para mostrar os avisos mudando.');
const steps = [['Em 2 dias', 'Faltam 2 dias para devolver Dom Casmurro.', 'FFF1D1', '8A5A00'], ['Amanhã', 'Falta 1 dia: devolva Dom Casmurro amanhã.', 'FFF1D1', '8A5A00'],
  ['Hoje', 'Hoje é o último dia para devolver Dom Casmurro.', 'FBE5E1', 'C2412F'], ['Em atraso', 'Em atraso há 3 dias. Aviso diário ao aluno e alerta no painel da biblioteca.', 'C2412F', 'FFFFFF']];
{ const gap = 0.45, w = (W - 2 * M - gap * 3) / 4;
  steps.forEach(([t, b, f, c], i) => { const x = M + i * (w + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.2, w, h: 4.3, fill: { color: f }, rectRadius: 0.18, line: { type: 'none' }, objectName: 'Etapa ' + t });
    s.addText(t, { x: x + 0.35, y: 2.55, w: w - 0.7, h: 0.8, fontFace: 'Cambria', fontSize: 30, bold: true, color: c, margin: 0, isTextBox: true });
    s.addText('“' + b + '”', { x: x + 0.35, y: 3.5, w: w - 0.7, h: 2.7, fontSize: 17, color: c, valign: 'top', margin: 0, isTextBox: true });
    if (i < 3) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + w + 0.08, y: 4.2, w: 0.3, h: 0.3, fill: { color: '4D6470' }, line: { type: 'none' }, objectName: 'Seta' });
  }); }

// 5 Perfis
s = slide('CONTEUDO_ALT', 'O aplicativo', 'Dois perfis de acesso', 'Cada um vê o que precisa', 'Sair e entrar como Bibliotecário no protótipo mostra o painel com os atrasos.');
[['Aluno', ['Pesquisa o acervo e pede empréstimo', 'Vê seus livros e as datas de devolução', 'Renova uma vez, se estiver em dia', 'Recebe os avisos de prazo'], SP[0]],
 ['Bibliotecária', ['Painel com empréstimos ativos e atrasos', 'Registra devoluções no balcão', 'Envia lembrete a quem está em atraso', 'Acompanha o número de empréstimos'], SP[4]]].forEach(([t, items, col], i) => {
  const w = (W - 2 * M - 0.4) / 2, x = M + i * (w + 0.4);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.2, w, h: 4.3, fill: { color: C.background1 }, rectRadius: 0.18, line: { type: 'none' }, objectName: 'Perfil ' + t });
  spine(s, x + 0.45, 2.6, col);
  s.addText(t, { x: x + 0.85, y: 2.6, w: w - 1.3, h: 0.55, fontFace: 'Cambria', fontSize: 26, bold: true, color: C.text1, margin: 0, valign: 'middle', isTextBox: true });
  s.addText(items.map((it, j) => ({ text: it, options: { bullet: true, breakLine: j < items.length - 1 } })), { x: x + 0.45, y: 3.45, w: w - 0.9, h: 2.8, fontSize: 18, color: C.text1, paraSpaceAfter: 10, valign: 'top', margin: 0, isTextBox: true });
});

// 6 Regras
pres.addSection({ title: 'Regras e etapas' });
s = slide('CONTEUDO', 'Regras e etapas', 'Regras sugeridas', 'Ponto de partida para combinarmos', 'Pedir à direção que valide ou ajuste essas regras antes da programação.');
const hd = { bold: true, color: C.text2, fontSize: 14, border: [{ type: 'none' }, { type: 'none' }, { pt: 1.5, color: '18303A' }, { type: 'none' }] };
const bd = { pt: 0.75, color: 'C9D3D2' };
const row = (a, b) => [{ text: a, options: { fontSize: 20, color: C.text1, border: [{ type: 'none' }, { type: 'none' }, bd, { type: 'none' }] } },
  { text: b, options: { fontSize: 20, bold: true, fontFace: 'Cambria', color: C.accent1, border: [{ type: 'none' }, { type: 'none' }, bd, { type: 'none' }] } }];
s.addTable([[{ text: 'Regra', options: hd }, { text: 'Proposta no protótipo', options: hd }], row('Prazo de empréstimo', '14 dias'), row('Livros ao mesmo tempo', 'Até 3 por aluno'), row('Renovação', '1 vez, +7 dias'), row('Avisos de devolução', '2 dias antes, 1 dia antes e no dia')],
  { x: M, y: 2.2, w: 8.2, colW: [3.8, 4.4], rowH: 0.7, margin: [0.1, 0.05, 0.1, 0], valign: 'middle' });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.4, y: 2.2, w: 3.23, h: 3.5, fill: { color: C.accent4 }, rectRadius: 0.18, line: { type: 'none' }, objectName: 'Observação' });
s.addText([{ text: 'A definir', options: { fontFace: 'Cambria', bold: true, fontSize: 22, breakLine: true } }, { text: ' ', options: { fontSize: 8, breakLine: true } },
  { text: 'Valores de exemplo, a combinar com a equipe gestora e a biblioteca.', options: { fontSize: 16 } }], { x: 9.75, y: 2.55, w: 2.55, h: 2.8, color: C.accent3, valign: 'top', margin: 0, isTextBox: true });

// 7 Etapas
s = slide('CONTEUDO_ALT', 'Regras e etapas', 'Como vamos construir', 'Do protótipo à Feira Literária',
  'As etapas acompanham o cronograma do projeto: diagnóstico do acervo no mês 1, incentivo ao empréstimo no mês 3 e feira no mês 6.');
const st = [['Agora', 'Protótipo', 'Telas navegáveis para validar a ideia com a escola.'], ['Etapa 2', 'Acervo cadastrado', 'Diagnóstico e cadastro dos livros, junto com a reorganização da biblioteca.'],
  ['Etapa 3', 'Teste com uma turma', 'Versão programada com o curso técnico de IA, usada por um grupo piloto.'], ['Etapa 4', 'Lançamento', 'Abertura para toda a escola, apresentada na Feira Cultural e Literária.']];
{ const w = (W - 2 * M) / 4;
  s.addShape(pres.shapes.LINE, { x: M + 0.2, y: 2.75, w: W - 2 * M - w + 0.2, h: 0, line: { color: 'C9D3D2', width: 3 }, objectName: 'Linha do tempo' });
  st.forEach(([l, t, b], i) => { const x = M + i * w;
    s.addShape(pres.shapes.OVAL, { x, y: 2.55, w: 0.4, h: 0.4, fill: { color: i === 0 ? '1F6F78' : 'FFFFFF' }, line: { color: '1F6F78', width: 2.5 }, objectName: 'Marco ' + t });
    s.addText(l, { x, y: 3.3, w: w - 0.35, h: 0.4, fontSize: 16, bold: true, color: C.accent1, margin: 0, isTextBox: true });
    s.addText(t, { x, y: 3.75, w: w - 0.35, h: 0.9, fontFace: 'Cambria', fontSize: 22, bold: true, color: C.text1, margin: 0, valign: 'top', isTextBox: true });
    s.addText(b, { x, y: 4.7, w: w - 0.35, h: 1.8, fontSize: 16, color: C.text2, margin: 0, valign: 'top', isTextBox: true });
  }); }

// 8 Medir
s = slide('CONTEUDO', 'Regras e etapas', 'Como mediremos o resultado', 'O aplicativo gera os números da avaliação',
  'A avaliação do projeto já considera a frequência à biblioteca e o número de empréstimos; o aplicativo registra isso automaticamente.');
cards(s, [['Empréstimos', 'Quantos livros saem por mês e por turma: indicador já previsto na avaliação do projeto.'],
  ['Frequência', 'Quantos alunos diferentes usam a biblioteca ao longo do semestre.'],
  ['Atrasos', 'Quantos livros voltam no prazo antes e depois dos avisos automáticos.']], C.background2);

// 9 Fim
pres.addSection({ title: 'Próximo passo' });
s = pres.addSlide({ masterName: 'CAPA', sectionTitle: 'Próximo passo' });
s.addText('Próximo passo', { placeholder: 'eyebrow' });
s.addText('Aprovar o protótipo e começar a programar', { placeholder: 'title' });
s.addText([{ text: 'Regras e prazos a validar com a direção. Protótipo navegável: ', options: {} }, { text: 'abrir o aplicativo de demonstração', options: { hyperlink: { url: 'https://claude.ai/artifact/P3yd6UgBrs2DcxJGJDHwdi' }, color: '7FD0D6', bold: true } }], { placeholder: 'sub' });
[3.0, 3.8, 2.6, 4.3, 3.4, 4.0, 2.9, 3.6].forEach((h, i) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.6 + i * 0.52, y: 7.5 - h, w: 0.42, h, fill: { color: SP[7 - i] }, rectRadius: 0.06, line: { type: 'none' }, objectName: 'Livro na estante' }));
s.addNotes('Encerrar abrindo o protótipo. Perguntas para a direção: prazo de empréstimo, limite de livros e quem cadastra o acervo.');

(async () => { const f = __dirname + '/Biblioteca_Viva_Aplicativo.pptx'; await pres.writeFile({ fileName: f }); await applyTheme(f, THEME); console.log('ok'); })();
