import { useMemo } from "react";
import type { Task } from "../types";
import { parseDate, todayISO } from "../utils/date";
import { subjectColor } from "../utils/subjects";
import Icon from "./Icon";

interface SubjectStatsProps {
  tasks: Task[];
}

/** Desempenho por disciplina e gráfico de tarefas concluídas nos últimos 7 dias. */
export default function SubjectStats({ tasks }: SubjectStatsProps) {
  const subjects = useMemo(() => {
    const map = new Map<string, { total: number; done: number }>();
    tasks.forEach((task) => {
      const entry = map.get(task.subject) ?? { total: 0, done: 0 };
      entry.total += 1;
      if (task.status === "Concluída") entry.done += 1;
      map.set(task.subject, entry);
    });
    return Array.from(map, ([name, value]) => ({ name, ...value, pct: Math.round((value.done / value.total) * 100) }))
      .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  }, [tasks]);

  const week = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, index) => {
      const iso = todayISO(index - 6);
      return {
        iso,
        label: index === 6 ? "Hoje" : parseDate(iso).toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""),
        count: tasks.filter((task) => task.completedAt === iso).length
      };
    });
    const max = Math.max(1, ...days.map((day) => day.count));
    const total = days.reduce((sum, day) => sum + day.count, 0);
    return { days, max, total };
  }, [tasks]);

  if (tasks.length === 0) return null;

  return (
    <section className="insights" aria-labelledby="insights-title">
      <div className="card insight-card">
        <div className="insight-head">
          <h2 id="insights-title"><Icon name="chart" size={16} />Progresso por disciplina</h2>
          <span>{subjects.length} {subjects.length === 1 ? "disciplina" : "disciplinas"}</span>
        </div>
        <ul className="subject-bars">
          {subjects.slice(0, 6).map((subject) => {
            const color = subjectColor(subject.name);
            return (
              <li key={subject.name}>
                <div className="subject-row">
                  <span><i style={{ background: color }} />{subject.name}</span>
                  <small>{subject.done}/{subject.total} • {subject.pct}%</small>
                </div>
                <div className="bar" role="progressbar" aria-valuenow={subject.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${subject.name}: ${subject.pct}% concluído`}>
                  <span style={{ width: `${subject.pct}%`, background: color }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card insight-card">
        <div className="insight-head">
          <h2><Icon name="fire" size={16} />Últimos 7 dias</h2>
          <span>{week.total} {week.total === 1 ? "tarefa concluída" : "tarefas concluídas"}</span>
        </div>
        <div className="week-chart" role="img" aria-label={`Tarefas concluídas por dia: ${week.days.map((day) => `${day.label} ${day.count}`).join(", ")}`}>
          {week.days.map((day) => (
            <div key={day.iso} className="week-bar">
              <em>{day.count > 0 ? day.count : ""}</em>
              <span style={{ height: `${Math.max(6, (day.count / week.max) * 100)}%` }} className={day.count ? "filled" : ""} />
              <small>{day.label}</small>
            </div>
          ))}
        </div>
        <p className="insight-foot">{week.total === 0 ? "Conclua uma tarefa para começar seu histórico." : week.total >= 5 ? "Semana produtiva! Continue assim. 🚀" : "Cada entrega conta. Mantenha o ritmo!"}</p>
      </div>
    </section>
  );
}
