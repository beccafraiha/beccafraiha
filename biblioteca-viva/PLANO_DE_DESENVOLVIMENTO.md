# Biblioteca Viva: plano de desenvolvimento do aplicativo

O protótipo foi aprovado. Este plano diz por onde começar e em que ordem construir. Cada etapa só termina quando todos os itens de **"Pronto quando"** estiverem cumpridos. Só então passamos para a próxima. Assim cada parte fica bem-feita antes de a gente empilhar outra por cima.

Referência visual e de comportamento: o protótipo em `biblioteca-viva/prototipo/index.html`.

---

## Visão geral

| Etapa | O que entrega | Depende de |
|---|---|---|
| 0. Decisões | Regras, equipe, ferramentas e cuidados com dados definidos | — |
| 1. Fundação | Projeto criado, publicado na internet, com o visual do protótipo | 0 |
| 2. Banco de dados | Onde ficam livros, alunos e empréstimos | 1 |
| 3. Login | Aluno e bibliotecária entram, cada um com seu perfil | 2 |
| 4. Acervo | Bibliotecária cadastra livros; aluno pesquisa | 3 |
| 5. Empréstimos | Pedir, retirar no balcão, devolver, renovar, reservar | 4 |
| 6. Avisos | "Faltam 2 dias", "amanhã", "hoje", "em atraso" | 5 |
| 7. Painel e números | Painel da bibliotecária e indicadores do projeto | 5 e 6 |
| 8. Teste com uma turma | Uso real, coleta e correção de bugs | 1 a 7 |
| 9. Lançamento | Abertura para a escola, na Feira Literária | 8 |

---

## Etapa 0: decisões antes de programar

Nenhuma linha de código ainda. Aqui a gente evita retrabalho.

1. **Fechar as regras com a direção:** prazo (14 dias?), limite de livros (3?), renovação (1 vez, +7 dias?), dias de aviso (2, 1 e no dia?), o que acontece no atraso (por exemplo, bloqueio de novos empréstimos?).
2. **Definir como o aluno entra:** pela matrícula com senha ou pelo e-mail institucional da escola, se houver. O e-mail institucional é mais simples e seguro.
3. **Montar a equipe** com o curso técnico de IA: quem programa, quem testa e quem cuida do cadastro do acervo. Também definir quem decide em caso de dúvida (a Profa. Lucilene).
4. **Cuidar dos dados dos alunos (LGPD):** muitos alunos são menores de idade. Guardar só o necessário (nome, turma, matrícula, e-mail) e combinar com a gestão a autorização de uso. Nada de dados sensíveis.
5. **Escolher as ferramentas.** Recomendação:
   - **Aplicativo web instalável (PWA):** abre em qualquer celular pelo navegador e pode ser "instalado" na tela inicial. Não precisa de loja de aplicativos, nem conta paga de desenvolvedor, nem aprovação da Apple ou do Google.
   - **Supabase** como servidor: banco de dados, login e rotinas automáticas, com plano gratuito suficiente para uma escola.
   - **React + Vite** para as telas, publicado gratuitamente (Vercel ou Netlify).
   - **GitHub** para guardar o código e organizar as tarefas e os bugs.

**Pronto quando:** as regras estão escritas e aprovadas, a equipe tem nomes e funções, a gestão autorizou o uso dos dados e as ferramentas foram escolhidas.

---

## Etapa 1: fundação

1. Criar o projeto (React + Vite) no repositório.
2. Trazer o visual do protótipo: cores, fontes, botões, cartões e a barra de abas.
3. Configurar a publicação automática: cada atualização no GitHub vai para o ar sozinha.
4. Configurar o PWA: nome, ícone e o "instalar na tela inicial".

**Pronto quando:** o aplicativo vazio, com o visual do protótipo, abre pelo celular num endereço da internet e pode ser instalado na tela inicial do celular, tanto Android quanto iPhone.

---

## Etapa 2: banco de dados

Tabelas principais:

- **livros:** título, autor, gênero, capa, sinopse.
- **exemplares:** cada cópia física de um livro, com um código. São os exemplares que são emprestados, não o livro.
- **usuarios:** nome, turma, matrícula, perfil (aluno ou bibliotecária).
- **emprestimos:** exemplar, aluno, data de retirada, data de devolução prevista, data de devolução real, renovado (sim/não).
- **reservas:** fila de espera de um livro sem exemplares livres.
- **avisos:** registro de cada notificação enviada, para não mandar o mesmo aviso duas vezes.

Regras de segurança no próprio banco: o aluno só vê os próprios empréstimos. Só a bibliotecária cadastra livros e registra devoluções.

**Pronto quando:** as tabelas existem, as regras de segurança foram testadas com um usuário aluno e um bibliotecário de teste, e um aluno de teste não consegue ver dados de outro aluno.

---

## Etapa 3: login

1. Tela de login igual à do protótipo.
2. Entrada de aluno e de bibliotecária. Cada perfil cai na sua tela inicial.
3. "Esqueci minha senha" e "Sair".
4. A bibliotecária consegue cadastrar alunos, um por um ou importando uma planilha da secretaria.

**Pronto quando:** um aluno e uma bibliotecária reais conseguem entrar, sair e recuperar a senha pelo celular. Um aluno não consegue abrir telas da bibliotecária, nem digitando o endereço direto.

---

## Etapa 4: acervo

Primeiro o lado da bibliotecária, porque sem livros cadastrados não há o que mostrar.

1. **Bibliotecária:** cadastrar, editar e retirar livros e exemplares. **Importar o acervo de uma planilha**, que vai poupar muito trabalho.
2. **Aluno:** busca por título ou autor, filtro por gênero e quantos exemplares estão disponíveis, como no protótipo.
3. Página de cada livro, com sinopse e disponibilidade.

**Pronto quando:** pelo menos 50 livros reais estão cadastrados, a busca encontra livros mesmo sem acento ("historia" acha "História") e a disponibilidade bate com a estante de verdade.

---

## Etapa 5: empréstimos

Fluxo recomendado: o aluno **pede** pelo app, a bibliotecária **confirma** quando ele retira o livro no balcão. O prazo só começa a contar na retirada.

1. Aluno pede o empréstimo. O app respeita o limite de livros.
2. Bibliotecária confirma a retirada e, depois, registra a devolução.
3. Renovação pelo aluno, só se ele não estiver em atraso e ainda não tiver renovado.
4. Reserva: quando o livro volta, o primeiro da fila é avisado.
5. Tela "Meus empréstimos" com a situação de cada livro, como no protótipo.

**Pronto quando:** todo o ciclo pedir → retirar → renovar → devolver funciona com livros reais, as regras da Etapa 0 são respeitadas em todos os casos e as contas de dias estão certas, inclusive na virada do mês e do ano.

---

## Etapa 6: avisos

O coração do projeto.

1. **Rotina diária automática**, por exemplo às 7h, que verifica todos os empréstimos e gera os avisos:
   - faltam 2 dias;
   - devolver amanhã;
   - devolver hoje;
   - em atraso (aviso diário ao aluno e alerta no painel da bibliotecária).
2. **Aviso dentro do app** (tela "Avisos" e o número no sininho).
3. **Notificação no celular (push).** Atenção: no iPhone, só funciona se o aluno instalar o app na tela inicial. Por isso vale ter também um **aviso por e-mail** de reserva.
4. Aviso de reserva disponível.

**Pronto quando:** com datas simuladas, cada um dos quatro avisos chega uma única vez, no dia certo, num Android e num iPhone, e não chega aviso de livro já devolvido.

---

## Etapa 7: painel da bibliotecária e números do projeto

1. Painel igual ao do protótipo: empréstimos ativos, atrasos, devoluções próximas.
2. Botão "Enviar lembrete" para quem está em atraso.
3. Relatórios para a avaliação do projeto: empréstimos por mês e por turma, alunos diferentes que usaram a biblioteca, atrasos antes e depois dos avisos, livros mais lidos.

**Pronto quando:** os números do painel conferem com uma contagem manual e a Profa. Lucilene consegue tirar os números da avaliação sem ajuda.

---

## Etapa 8: teste com uma turma e correção de bugs

1. Liberar o app para **uma turma** durante 2 a 3 semanas.
2. **Canal único para relatar problemas:** um formulário simples (o que aconteceu, em que tela, qual celular, print). Cada relato vira uma tarefa no GitHub.
3. **Classificar cada bug:**
   - 🔴 **Grave:** impede usar ou mostra informação errada (prazo errado, aviso errado, dado de outro aluno). Corrigir antes de qualquer outra coisa.
   - 🟡 **Médio:** atrapalha, mas existe um jeito de contornar. Corrigir antes do lançamento.
   - 🟢 **Leve:** aparência e textos. Corrigir quando houver tempo.
4. Para cada bug corrigido: reproduzir o erro, corrigir, testar de novo no celular e só então fechar a tarefa.
5. Ouvir a turma: o que foi confuso, o que faltou.

**Pronto quando:** não há nenhum bug grave nem médio aberto e a turma piloto usou o app de verdade, com empréstimos e devoluções reais.

---

## Etapa 9: lançamento

1. Cadastrar o restante do acervo e todos os alunos.
2. Guia curto de uso para alunos e professores (pode virar uma produção dos próprios alunos).
3. Apresentação na Feira Cultural e Literária.
4. Continuar recebendo relatos de bugs pelo mesmo formulário.

---

## Regras de trabalho para cada parte ficar impecável

- **Uma etapa por vez.** Não começar a próxima com a anterior pela metade.
- **Testar sempre no celular**, não só no computador.
- **Cada mudança passa por outra pessoa** da equipe antes de ir para o ar.
- **Dados de teste separados dos dados reais**: nunca testar com o cadastro dos alunos de verdade.
- **Anotar decisões** neste arquivo ou nas tarefas do GitHub, para ninguém depender da memória.
