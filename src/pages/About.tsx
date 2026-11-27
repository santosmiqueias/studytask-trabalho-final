import { Link } from "react-router-dom";
import Icon, { type IconName } from "../components/Icon";
import SectionTitle from "../components/SectionTitle";

const pillars: { icon: IconName; title: string; text: string }[] = [
  { icon: "target", title: "Objetivo", text: "Ajudar estudantes a controlar atividades acadêmicas, visualizar prazos e acompanhar o que já foi concluído." },
  { icon: "user", title: "Para quem", text: "Estudantes que lidam com várias disciplinas e precisam de uma visão rápida do que fazer primeiro." },
  { icon: "message", title: "Comunicação clara", text: "Cada tela diz exatamente o que está acontecendo: prazos em linguagem natural, avisos e confirmações." }
];

const flow = [
  { title: "Cadastre", text: "Informe nome, disciplina, prazo (com atalhos como “Amanhã”), prioridade e anotações." },
  { title: "Acompanhe", text: "O painel calcula quanto falta para cada prazo, destaca as atrasadas e mostra o progresso." },
  { title: "Planeje a semana", text: "Alterne para a agenda e veja o que vence nos próximos 7 dias, separado por dia." },
  { title: "Foque", text: "Escolha uma tarefa e use o cronômetro Pomodoro: 25 minutos de foco e 5 de pausa." },
  { title: "Conclua e analise", text: "Marque como feita, edite se precisar e acompanhe o progresso por disciplina." },
  { title: "Fique de olho nos feriados", text: "O painel consulta a BrasilAPI e avisa quando uma entrega cai em um feriado nacional." }
];

const stack: { icon: IconName; name: string; role: string }[] = [
  { icon: "code", name: "React.js", role: "16 componentes funcionais e Context API" },
  { icon: "layers", name: "TypeScript", role: "Tipos para tarefas e propriedades" },
  { icon: "arrow", name: "React Router", role: "Navegação entre as 5 páginas" },
  { icon: "sparkles", name: "CSS moderno", role: "Design responsivo e tema escuro" },
  { icon: "database", name: "LocalStorage", role: "Persistência no navegador" },
  { icon: "target", name: "Vite", role: "Build rápido e servidor de desenvolvimento" },
  { icon: "calendar", name: "BrasilAPI", role: "API REST real com os feriados nacionais" },
  { icon: "github", name: "GitHub Pages", role: "Deploy automático com GitHub Actions" },
  { icon: "keyboard", name: "Acessibilidade", role: "Atalhos, foco visível e leitores de tela" }
];

const hooks = [
  { name: "useState", text: "Tarefas, filtros, busca, formulários, cronômetro, tema e avisos." },
  { name: "useEffect", text: "Salva no LocalStorage, busca a API, roda o cronômetro e reage a cliques fora dos menus." },
  { name: "useMemo", text: "Calcula indicadores, lista filtrada, agenda e estatísticas sem retrabalho." },
  { name: "useRef", text: "Foca campos, abre o seletor de arquivo e guarda o título original da aba." },
  { name: "useContext", text: "Compartilha o estudante conectado entre Cabeçalho, Painel, Login e Contato." },
  { name: "useCallback", text: "Mantém estáveis as funções passadas ao Toast, ao Modal e ao cronômetro." },
  { name: "useImperativeHandle", text: "Expõe o método focus() do formulário para o atalho de teclado N." },
  { name: "Hooks personalizados", text: "useTasks, useHolidays, useKeyboardShortcut e useReveal (animação ao rolar)." }
];

export default function About() {
  return (
    <main className="page">
      <SectionTitle eyebrow="SOBRE O PROJETO" title="Conheça o StudyTask" description="Uma aplicação criada para tirar o peso da organização e deixar sua energia para o que importa: estudar." />

      <div className="pillar-grid">
        {pillars.map((pillar) => (
          <article className="card pillar reveal" key={pillar.title}>
            <span className="feature-icon"><Icon name={pillar.icon} size={20} /></span>
            <h2>{pillar.title}</h2>
            <p>{pillar.text}</p>
          </article>
        ))}
      </div>

      <section className="about-split">
        <div className="card">
          <h2 className="card-title">Como funciona?</h2>
          <ol className="timeline">
            {flow.map((item, index) => (
              <li key={item.title}>
                <span className="timeline-dot">{index + 1}</span>
                <div><strong>{item.title}</strong><p>{item.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div className="card">
          <h2 className="card-title">Hooks utilizados</h2>
          <ul className="hook-list">
            {hooks.map((hook) => (
              <li key={hook.name}><code>{hook.name}</code><span>{hook.text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-block">
        <SectionTitle as="h2" eyebrow="TECNOLOGIAS" title="Construído com ferramentas modernas" description="Uma base sólida, tipada e fácil de manter." />
        <div className="stack-grid">
          {stack.map((item) => (
            <div className="card stack-item reveal" key={item.name}>
              <span className="stack-icon"><Icon name={item.icon} size={18} /></span>
              <div><strong>{item.name}</strong><small>{item.role}</small></div>
            </div>
          ))}
        </div>
      </section>

      <div className="notice-card">
        <Icon name="info" size={18} />
        <p><strong>Transparência:</strong> as telas de Login e Contato são demonstrativas. Não há autenticação real nem envio de dados para servidores. As tarefas ficam no seu navegador; apenas os feriados são consultados na BrasilAPI.</p>
        <Link to="/dashboard" className="button button-primary">Experimentar o painel</Link>
      </div>
    </main>
  );
}
