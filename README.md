# StudyTask: gerenciador de tarefas acadêmicas

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)

Trabalho final (AV2) da disciplina **Front-end Frameworks**, do curso de **Análise e Desenvolvimento de Sistemas**.

O **StudyTask** ajuda estudantes a cadastrar, planejar, estudar e concluir tarefas acadêmicas. O painel mostra em linguagem simples o que está atrasado e o que vence em breve. Também traz uma **agenda da semana**, um **cronômetro Pomodoro**, o **progresso por disciplina** e os feriados nacionais que estão chegando, vindos da **BrasilAPI**.

🔗 **Deploy:** https://santosmiqueias.github.io/studytask-trabalho-final/

![Página inicial](docs/screenshots/desktop-inicio.png)

---

## 👤 Integrante e componentes

| Integrante | Responsável por |
|---|---|
| **Miqueias Silva dos Santos** | Projeto completo: todos os 16 componentes funcionais, as 5 páginas, os hooks, a integração com a API e o deploy |

O grupo tem um único integrante. Por isso, todos os componentes abaixo foram desenvolvidos e são apresentados por ele.

| # | Componente | Arquivo | Responsabilidade |
|---|---|---|---|
| 1 | `Header` | `src/components/Header.tsx` | Navegação, menu mobile, tema claro/escuro e avatar do estudante conectado |
| 2 | `Footer` | `src/components/Footer.tsx` | Rodapé com links e identificação do projeto |
| 3 | `SectionTitle` | `src/components/SectionTitle.tsx` | Título, subtítulo e descrição padronizados das seções |
| 4 | `StatCard` | `src/components/StatCard.tsx` | Indicadores do painel (total, pendentes, atrasadas, concluídas) |
| 5 | `TaskBadge` | `src/components/TaskBadge.tsx` | Selo com a situação do prazo ("Vence hoje", "Atrasada há 2 dias"…) |
| 6 | `TaskCard` | `src/components/TaskCard.tsx` | Exibe uma tarefa; concluir, editar, modo foco, anotações e exclusão com confirmação |
| 7 | `TaskForm` | `src/components/TaskForm.tsx` | Cadastro e edição: validação por campo, datas rápidas, prioridade e anotações |
| 8 | `EmptyState` | `src/components/EmptyState.tsx` | Mensagem contextual quando não há tarefas para exibir |
| 9 | `ProgressRing` | `src/components/ProgressRing.tsx` | Anel com a porcentagem de tarefas concluídas |
| 10 | `Toast` | `src/components/Toast.tsx` | Aviso após cada ação, com botão "Desfazer" |
| 11 | `HolidayCard` | `src/components/HolidayCard.tsx` | Próximos feriados da BrasilAPI, com carregamento e erro |
| 12 | `Icon` | `src/components/Icon.tsx` | Ícones SVG leves, sem bibliotecas externas |
| 13 | `Modal` | `src/components/Modal.tsx` | Janela sobreposta acessível (Esc, clique fora, foco), usada na edição |
| 14 | `WeekView` | `src/components/WeekView.tsx` | Agenda dos próximos 7 dias, com colunas de atrasadas e "depois" |
| 15 | `FocusTimer` | `src/components/FocusTimer.tsx` | Cronômetro Pomodoro (25/5 min) ligado a uma tarefa, com aviso sonoro |
| 16 | `SubjectStats` | `src/components/SubjectStats.tsx` | Progresso por disciplina e gráfico das concluídas nos últimos 7 dias |

---

## ✅ Requisitos do trabalho

| Requisito do enunciado | Como foi atendido |
|---|---|
| React.js com **TypeScript** | Todo o código está em `.ts`/`.tsx`, com tipos em `src/types.ts` e props tipadas |
| Mínimo de **8 componentes funcionais** | **16 componentes** (tabela acima) |
| Pelo menos **5 páginas** | **Início, Sobre, Login, Painel e Contato**, além de uma página 404 |
| Ao menos **4 hooks diferentes** | `useState`, `useEffect`, `useMemo`, `useRef`, `useContext`, `useCallback`, `useImperativeHandle` e 4 hooks próprios: `useTasks`, `useHolidays`, `useKeyboardShortcut` e `useReveal` |
| Roteamento | React Router DOM (`src/App.tsx`) |
| Integração com dados | Dados estáticos e LocalStorage para as tarefas, backup em JSON e **API REST real** (BrasilAPI) para os feriados |
| **Backend/API (opcional, +1,0)** | Consumo da BrasilAPI em `src/services/holidaysApi.ts` e `src/hooks/useHolidays.ts` |
| README com instalação e uso | Seções abaixo |
| Identificação dos membros e componentes | Seção "Integrante e componentes" |
| Prints das telas | Seção "Telas da aplicação" |
| **Deploy (opcional)** | GitHub Pages com deploy automático por GitHub Actions |

### Hooks utilizados

| Hook | Onde | Para quê |
|---|---|---|
| `useState` | Formulários, painel, cabeçalho, cronômetro | Tarefas, filtros, busca, ordenação, visualização, tema, cronômetro, avisos e erros |
| `useEffect` | `useTasks`, `useHolidays`, `FocusTimer`, `Header`, `Modal`, `Toast`, `App` | Salvar no LocalStorage, buscar a API, rodar o cronômetro, aplicar o tema, fechar menus ao clicar fora e atualizar o título da aba |
| `useMemo` | `useTasks`, `useHolidays`, `Dashboard`, `SubjectStats` | Calcular indicadores, lista filtrada/ordenada, próximos feriados e estatísticas |
| `useRef` | `TaskForm`, `Dashboard`, `Modal`, `FocusTimer` | Focar campos, abrir o seletor de arquivo, detectar clique fora e guardar o título original da aba |
| `useContext` | `UserContext` → `Header`, `Dashboard`, `Login`, `Contact`, `Home` | Compartilhar o estudante conectado com toda a aplicação |
| `useCallback` | `Dashboard`, `useHolidays` | Manter estáveis as funções passadas ao Toast, ao Modal e ao cronômetro |
| `useImperativeHandle` | `TaskForm` | Expor o método `focus()` do formulário para o atalho de teclado <kbd>N</kbd> |
| `useTasks` *(custom)* | `src/hooks/useTasks.ts` | Adicionar, editar, concluir, excluir, restaurar, limpar concluídas e importar tarefas |
| `useHolidays` *(custom)* | `src/hooks/useHolidays.ts` | Consumir a BrasilAPI, com estados de carregamento, sucesso e erro |
| `useKeyboardShortcut` *(custom)* | `src/hooks/useKeyboardShortcut.ts` | Atalhos de teclado que ignoram quando o usuário está digitando |
| `useReveal` *(custom)* | `src/hooks/useReveal.ts` | Animar a entrada das seções ao rolar a página (IntersectionObserver) |

### Funcionalidades

- **Prazos em linguagem natural** ("Vence amanhã", "Atrasada há 2 dias") com cores por urgência
- **Edição de tarefas** em janela, **anotações**, prioridade e **datas rápidas** (Hoje, Amanhã, Em 1 semana)
- **Cores automáticas por disciplina**, sugestões de disciplinas já usadas e **filtro por disciplina**
- **Agenda da semana**: alterna entre lista e colunas com os próximos 7 dias
- **Modo foco (Pomodoro)**: 25 min de foco e 5 de pausa, com aviso sonoro e o tempo na aba do navegador
- **Progresso por disciplina** e gráfico das tarefas concluídas nos últimos 7 dias
- **Desfazer** ao concluir, reabrir, excluir, limpar concluídas ou importar
- **Backup**: exportar e importar as tarefas em JSON
- **Login de demonstração com Context API**: o nome personaliza o painel, o cabeçalho e preenche o Contato
- **Atalhos de teclado**: <kbd>N</kbd> nova tarefa, <kbd>/</kbd> buscar, <kbd>Esc</kbd> fechar janelas
- Tema claro/escuro, layout responsivo, animações suaves e suporte a `prefers-reduced-motion`

### Integração com API (BrasilAPI)

- **Endpoint:** `GET https://brasilapi.com.br/api/feriados/v1/{ano}` (API REST pública e gratuita, sem chave)
- O painel busca os feriados do ano atual e do próximo, mostra os 3 próximos e **avisa quando a data de entrega de uma tarefa cai em um feriado nacional**.
- Enquanto carrega, o card mostra um esqueleto animado. Se a API falhar, aparece uma mensagem de erro com o botão **"Tentar novamente"**.
- A requisição é cancelada (`AbortController`) se o usuário sair da página antes da resposta.

---

## 🖼️ Telas da aplicação

| Início | Sobre |
|---|---|
| ![Início](docs/screenshots/desktop-inicio.png) | ![Sobre](docs/screenshots/desktop-sobre.png) |

| Login | Contato |
|---|---|
| ![Login](docs/screenshots/desktop-login.png) | ![Contato](docs/screenshots/desktop-contato.png) |

**Painel**: indicadores, progresso, tarefas com cores por prazo e disciplina, modo foco, feriados da API e estatísticas

![Painel](docs/screenshots/desktop-dashboard.png)

| Agenda da semana | Edição de tarefa |
|---|---|
| ![Agenda da semana](docs/screenshots/desktop-semana.png) | ![Edição](docs/screenshots/desktop-edicao.png) |

| Painel no tema escuro | Celular: início | Celular: painel |
|---|---|---|
| ![Painel escuro](docs/screenshots/escuro-dashboard.png) | ![Mobile início](docs/screenshots/mobile-inicio.png) | ![Mobile painel](docs/screenshots/mobile-dashboard.png) |

---

## 🚀 Como executar

Pré-requisito: [Node.js](https://nodejs.org/) versão LTS (18 ou superior).

```bash
git clone https://github.com/santosmiqueias/studytask-trabalho-final.git
cd studytask-trabalho-final
npm install
npm run dev
```

Abra no navegador o endereço exibido pelo Vite (normalmente `http://localhost:5173`).

### Versão de produção

```bash
npm run build
npm run preview
```

### Deploy no GitHub Pages

O workflow `.github/workflows/deploy.yml` publica o site automaticamente a cada push na branch `main`.
Para ativar, faça uma única vez: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

---

## 🧭 Como usar

1. (Opcional) Em **Entrar**, informe seu nome e e-mail: o painel passa a cumprimentar você pelo nome.
2. No **Painel**, preencha nome, disciplina, data (ou use **Hoje/Amanhã/Em 1 semana**), prioridade e, se quiser, uma anotação. Clique em **"Adicionar tarefa"** ou tecle <kbd>N</kbd> para começar.
3. Clique na caixinha ou em **"Concluir"** para finalizar. Use o lápis para **editar** e a lixeira para **excluir** (com confirmação). Em todas as ações aparece um aviso com **"Desfazer"**.
4. Filtre por **status** e por **disciplina**, **busque** (atalho <kbd>/</kbd>) e **ordene** por prazo, prioridade ou mais recentes.
5. Clique em **Semana** para ver a **agenda dos próximos 7 dias**. Clique em uma tarefa para editá-la.
6. Clique no relógio de uma tarefa para levá-la ao **Modo foco** e inicie o Pomodoro.
7. Acompanhe o **progresso por disciplina** e o gráfico da semana no fim da lista.
8. No menu **⋯**, exporte ou importe um **backup** e limpe as tarefas concluídas.
9. Alterne entre **tema claro e escuro** pelo botão no topo.

> As telas de **Login** e **Contato** são demonstrativas: a senha não é verificada nem armazenada, e o Contato não envia mensagens para servidor. As tarefas ficam salvas no **LocalStorage** do navegador.

---

## 🗂️ Estrutura do projeto

```text
src/
  components/   # 16 componentes funcionais reutilizáveis
  context/      # UserContext (Context API) com o estudante conectado
  hooks/        # useTasks, useHolidays, useKeyboardShortcut e useReveal
  pages/        # Home, About, Login, Dashboard, Contact e NotFound
  services/     # acesso à BrasilAPI (holidaysApi.ts)
  utils/        # datas, prazos e cores por disciplina
  App.tsx       # rotas e layout
  main.tsx      # inicialização com BrowserRouter
  types.ts      # tipos e interfaces TypeScript
  styles.css    # design system (tokens, tema escuro, responsivo)
docs/screenshots/  # prints das telas
```

## 🛠️ Tecnologias

React.js 18 · TypeScript 5 · Vite 6 · React Router DOM 7 · Context API · CSS moderno (variáveis, grid, tema escuro) · LocalStorage · BrasilAPI · GitHub Actions + GitHub Pages

## Licença

Código sob a licença [MIT](LICENSE).
