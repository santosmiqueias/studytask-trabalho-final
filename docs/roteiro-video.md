# Roteiro de apresentação: StudyTask (até 15 minutos)

> Apresentador: **Miqueias Silva dos Santos** (integrante único, responsável por todos os componentes).
> Use o roteiro como guia e explique com suas palavras. Os tempos são aproximados.
> Versão em PDF: [Roteiro_Apresentacao_StudyTask.pdf](Roteiro_Apresentacao_StudyTask.pdf)

## 1. Abertura — 1 min
"Olá! Meu nome é Miqueias Silva dos Santos e vou apresentar o StudyTask, meu trabalho final da disciplina Front-end Frameworks, do curso de Análise e Desenvolvimento de Sistemas. O StudyTask é um gerenciador de tarefas acadêmicas: ele ajuda o estudante a organizar trabalhos e provas, planejar a semana, estudar com foco e acompanhar o progresso."

## 2. Tecnologias — 1 min
"Usei React com TypeScript, Vite para desenvolvimento e build e React Router para a navegação. O estado do estudante conectado é compartilhado com a Context API. As tarefas ficam no LocalStorage, os feriados vêm de uma API real, a BrasilAPI, e o site está publicado no GitHub Pages com deploy automático."

## 3. Tour pelas páginas — 2 min
- **Início:** recursos, agenda da semana, como funciona e perguntas frequentes (as seções aparecem com animação ao rolar).
- **Sobre:** objetivo, fluxo de uso, hooks e tecnologias.
- **Login:** informar nome, e-mail e senha → o painel passa a cumprimentar pelo nome e aparece o avatar no topo. *A senha não é verificada nem guardada.*
- **Painel:** a parte principal (próximo tópico).
- **Contato:** já vem com nome e e-mail preenchidos pelo login; confirmação na tela. *Não envia dados para servidor.*
- Mostrar o **tema escuro**, o **menu no celular** e a **página 404**.

## 4. Demonstração do Painel — 3 min
1. Saudação com o nome, mensagem que muda com a situação, próxima entrega e anel de progresso.
2. Os 4 indicadores: total, pendentes, atrasadas e concluídas.
3. Teclar **N**, tentar salvar vazio (mensagens de validação) e cadastrar usando **"Amanhã"**, prioridade e anotação.
4. **Concluir** e **Desfazer**; **editar** pelo lápis (janela de edição); **excluir** com confirmação.
5. **Busca** (tecla /), **abas**, **filtro por disciplina** (cores automáticas) e **ordenação**.
6. Alternar para **Semana** e mostrar a agenda dos próximos 7 dias.
7. Clicar no relógio de uma tarefa → **Modo foco** → Iniciar (o tempo aparece na aba do navegador).
8. **Progresso por disciplina**, gráfico dos últimos 7 dias e card de **feriados**.
9. Menu **⋯**: exportar backup, importar e limpar concluídas.

## 5. Componentes — 3 min
"Dividi a interface em 16 componentes funcionais, cada um com uma responsabilidade."
- **Header / Footer:** navegação, menu mobile, tema e avatar; rodapé.
- **SectionTitle:** títulos padronizados.
- **StatCard:** cada indicador, configurado por props.
- **TaskForm:** cadastro *e* edição (o mesmo componente, reaproveitado).
- **TaskCard / TaskBadge:** a tarefa e a situação do prazo em linguagem natural.
- **EmptyState:** mensagens para cada situação vazia.
- **ProgressRing:** anel em SVG, usado no progresso e no cronômetro.
- **Toast:** aviso com "Desfazer".
- **Modal:** janela acessível (Esc, clique fora, foco).
- **WeekView:** agenda da semana.
- **FocusTimer:** cronômetro Pomodoro.
- **SubjectStats:** progresso por disciplina e gráfico semanal.
- **HolidayCard:** feriados da API.
- **Icon:** ícones SVG sem bibliotecas.

*Mostrar no editor:* `TaskCard.tsx` (props tipadas) e `TaskForm.tsx` (reaproveitado na edição).

## 6. Hooks — 3 min
- **useState:** tarefas, filtros, visualização, cronômetro, tema e avisos.
- **useEffect:** salvar no LocalStorage, buscar a API, rodar o cronômetro, fechar menus ao clicar fora.
- **useMemo:** indicadores, lista filtrada, agenda e estatísticas.
- **useRef:** focar campos, abrir o seletor de arquivo e detectar clique fora.
- **useContext:** o `UserContext` compartilha o estudante conectado entre Cabeçalho, Painel, Login e Contato.
- **useCallback:** funções estáveis para o Toast, o Modal e o cronômetro.
- **useImperativeHandle:** o formulário expõe `focus()` para o atalho **N**.
- **Hooks personalizados:** `useTasks` (lógica das tarefas), `useHolidays` (API), `useKeyboardShortcut` (atalhos) e `useReveal` (animação ao rolar).

*Mostrar no editor:* `context/UserContext.tsx`, `hooks/useTasks.ts`, `hooks/useHolidays.ts` e `components/FocusTimer.tsx`.

## 7. API, TypeScript e rotas — 1 min
"A integração usa o endpoint de feriados da BrasilAPI (`services/holidaysApi.ts`). O `useHolidays` controla carregamento, sucesso e erro e cancela a requisição com `AbortController`. Em `types.ts` estão as interfaces `Task`, `Holiday` e `User`, e o `App.tsx` declara as rotas com o React Router."

## 8. Encerramento — 1 min
"O projeto atende a todos os requisitos: React com TypeScript, cinco páginas, dezesseis componentes funcionais e onze hooks — sete do React e quatro personalizados. Também inclui os opcionais: integração com API real e deploy no GitHub Pages. Como melhorias futuras: autenticação real e sincronizar as tarefas em um banco de dados. Obrigado pela atenção!"

---

## Checklist antes de gravar
- [ ] Abrir o site publicado (ou `npm run dev`) e conferir se os feriados carregam.
- [ ] Sair da conta (se estiver conectado) para mostrar o login do zero.
- [ ] Ter tarefas de exemplo na lista (se necessário, limpe o LocalStorage do site).
- [ ] Deixar o VS Code aberto com `App.tsx`, `types.ts`, `UserContext.tsx`, `useTasks.ts`, `useHolidays.ts`, `TaskForm.tsx`, `TaskCard.tsx` e `FocusTimer.tsx`.
- [ ] Não dizer que Login e Contato funcionam de verdade: são demonstrativos.
- [ ] Depois de publicar o vídeo, colar o link do YouTube no README.
