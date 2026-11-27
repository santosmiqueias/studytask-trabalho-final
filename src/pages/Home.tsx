import { useState } from "react";
import { Link } from "react-router-dom";
import Icon, { type IconName } from "../components/Icon";
import SectionTitle from "../components/SectionTitle";
import { useUser } from "../context/UserContext";
import { firstName } from "../utils/subjects";

const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "clock", title: "Prazos que avisam", text: "Cada tarefa mostra quanto tempo falta, e as atrasadas ganham destaque em vermelho." },
  { icon: "columns", title: "Agenda da semana", text: "Veja num relance o que vence hoje, amanhã e nos próximos 7 dias." },
  { icon: "fire", title: "Modo foco", text: "Cronômetro Pomodoro integrado: 25 minutos de foco, 5 de pausa, ligado à tarefa." },
  { icon: "chart", title: "Progresso por disciplina", text: "Barras por matéria e gráfico das tarefas concluídas na última semana." },
  { icon: "calendar", title: "Feriados em tempo real", text: "O painel consulta a BrasilAPI e avisa quando uma entrega cai em um feriado." },
  { icon: "download", title: "Backup em um clique", text: "Exporte e importe suas tarefas em JSON para levar a outro computador." }
];

const steps = [
  { title: "Cadastre", text: "Registre trabalhos, provas e listas com prazo, prioridade e anotações." },
  { title: "Planeje", text: "Use a agenda da semana para decidir o que fazer primeiro." },
  { title: "Foque e conclua", text: "Estude com o Pomodoro, marque como feito e veja seu progresso crescer." }
];

const faq = [
  { q: "Preciso criar uma conta?", a: "Não. Você pode usar o painel direto. Se quiser, informe seu nome na tela de entrada para personalizar a saudação — é só uma demonstração, a senha não é guardada." },
  { q: "Onde minhas tarefas ficam salvas?", a: "No LocalStorage do seu navegador. Nada é enviado para servidores. Para levar as tarefas a outro computador, use “Exportar backup” no menu do painel." },
  { q: "Funciona no celular?", a: "Sim. Todas as telas se adaptam ao tamanho da tela, e o menu vira um painel compacto em telas pequenas." },
  { q: "De onde vêm os feriados?", a: "Da BrasilAPI, uma API pública e gratuita. O painel busca os feriados nacionais do ano atual e do próximo." }
];

export default function Home() {
  const { user } = useUser();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="pill"><Icon name="sparkles" size={14} />{user ? `Bem-vindo de volta, ${firstName(user.name)}!` : "Gerenciador de tarefas acadêmicas"}</span>
          <h1>Saiba sempre <span className="gradient-text">o que estudar agora.</span></h1>
          <p>O StudyTask reúne trabalhos, provas e atividades em um painel claro, que avisa o que está atrasado, organiza sua semana e ajuda você a manter o foco até a entrega.</p>
          <div className="hero-actions">
            <Link className="button button-primary button-lg" to="/dashboard">{user ? "Continuar no meu painel" : "Abrir meu painel"}<Icon name="arrow" size={16} /></Link>
            <Link className="button button-ghost button-lg" to="/sobre">Como funciona</Link>
          </div>
          <ul className="hero-proof">
            <li><Icon name="check" size={14} />Gratuito</li>
            <li><Icon name="check" size={14} />Sem cadastro obrigatório</li>
            <li><Icon name="check" size={14} />Funciona no celular</li>
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="mock-window">
            <div className="mock-top"><i></i><i></i><i></i><span>Painel • StudyTask</span></div>
            <div className="mock-head">
              <div>
                <small>Boa tarde, estudante!</small>
                <strong>2 entregas esta semana</strong>
              </div>
              <div className="mock-ring"><span>67%</span></div>
            </div>
            <div className="mock-task overdue"><i></i><div><b>Lista de exercícios</b><small>Cálculo I</small></div><em>Atrasada</em></div>
            <div className="mock-task soon"><i></i><div><b>Trabalho final de React</b><small>Front-end</small></div><em>Vence amanhã</em></div>
            <div className="mock-task done"><i></i><div><b>Atividade de lógica</b><small>Algoritmos</small></div><em>Entregue</em></div>
          </div>
          <div className="float-card float-a"><Icon name="check" size={16} /><span>Tarefa concluída!</span></div>
          <div className="float-card float-b"><Icon name="fire" size={16} /><span>Foco: 24:59</span></div>
        </div>
      </section>

      <section className="metrics-strip reveal">
        <div><strong>5</strong><span>páginas navegáveis</span></div>
        <div><strong>2</strong><span>modos de visualização</span></div>
        <div><strong>25 min</strong><span>ciclos de foco Pomodoro</span></div>
        <div><strong>1</strong><span>API pública integrada</span></div>
      </section>

      <section className="section">
        <SectionTitle as="h2" eyebrow="RECURSOS" title="Tudo o que você precisa, nada que atrapalhe" description="Ferramentas pensadas para a rotina de quem estuda: rápidas de usar e fáceis de entender." />
        <div className="feature-grid">
          {features.map((feature, index) => (
            <article className="card feature-card reveal" key={feature.title} style={{ transitionDelay: `${(index % 3) * 80}ms` }}>
              <span className="feature-icon"><Icon name={feature.icon} size={20} /></span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="showcase">
          <div className="showcase-copy reveal">
            <span className="eyebrow">AGENDA DA SEMANA</span>
            <h2>Sua semana inteira em uma tela</h2>
            <p>Alterne entre lista e agenda com um clique. As tarefas atrasadas aparecem primeiro, e cada disciplina ganha uma cor própria para você bater o olho e entender.</p>
            <ul className="check-list">
              <li><Icon name="check" size={16} />Cores automáticas por disciplina</li>
              <li><Icon name="check" size={16} />Clique em uma tarefa para editar</li>
              <li><Icon name="check" size={16} />Atalhos de teclado: <kbd>N</kbd> e <kbd>/</kbd></li>
            </ul>
          </div>
          <div className="showcase-visual reveal" aria-hidden="true">
            {[
              { d: "Hoje", items: [["Lista 4", "#ef4444"]] },
              { d: "Amanhã", items: [["Slides React", "#6366f1"], ["Resumo cap. 3", "#10b981"]] },
              { d: "Qui", items: [] },
              { d: "Sex", items: [["Prova BD", "#f59e0b"]] }
            ].map((col) => (
              <div className="mini-col" key={col.d}>
                <strong>{col.d}</strong>
                {col.items.length === 0 && <span className="mini-free">Livre ✨</span>}
                {col.items.map(([label, color]) => <span key={label} className="mini-task" style={{ borderLeftColor: color }}>{label}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionTitle as="h2" eyebrow="COMO FUNCIONA" title="Três passos para uma rotina organizada" description="Sem tutorial, sem configuração. Você entende tudo na primeira vez que usa." />
        <ol className="steps-grid">
          {steps.map((step, index) => (
            <li key={step.title} className="step reveal" style={{ transitionDelay: `${index * 90}ms` }}>
              <span className="step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section-alt">
        <SectionTitle as="h2" eyebrow="DÚVIDAS" title="Perguntas frequentes" description="Respostas rápidas para o que mais perguntam sobre o StudyTask." />
        <div className="faq reveal">
          {faq.map((item, index) => {
            const open = openFaq === index;
            return (
              <div key={item.q} className={`faq-item ${open ? "open" : ""}`}>
                <button type="button" aria-expanded={open} aria-controls={`faq-${index}`} onClick={() => setOpenFaq(open ? null : index)}>
                  {item.q}<Icon name="plus" size={18} />
                </button>
                <div id={`faq-${index}`} className="faq-answer" role="region" hidden={!open}><p>{item.a}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="cta-band reveal">
          <div>
            <h2>Pronto para colocar os estudos em dia?</h2>
            <p>Já deixamos algumas tarefas de exemplo para você explorar.</p>
          </div>
          <Link className="button button-white button-lg" to="/dashboard">Começar agora<Icon name="arrow" size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
