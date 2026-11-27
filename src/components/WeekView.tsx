import type { Task } from "../types";
import { daysUntil, parseDate, todayISO } from "../utils/date";
import { subjectColor } from "../utils/subjects";

interface WeekViewProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
}

interface Column {
  key: string;
  title: string;
  subtitle: string;
  tone?: "overdue" | "today";
  items: Task[];
}

/** Agenda dos próximos 7 dias, com uma coluna para atrasadas e outra para depois. */
export default function WeekView({ tasks, onEdit }: WeekViewProps) {
  const pending = tasks.filter((task) => task.status === "Pendente").sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const columns: Column[] = [];

  const overdue = pending.filter((task) => daysUntil(task.dueDate) < 0);
  if (overdue.length) columns.push({ key: "overdue", title: "Atrasadas", subtitle: `${overdue.length} pendente${overdue.length > 1 ? "s" : ""}`, tone: "overdue", items: overdue });

  for (let offset = 0; offset < 7; offset++) {
    const iso = todayISO(offset);
    const date = parseDate(iso);
    const weekday = date.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
    columns.push({
      key: iso,
      title: offset === 0 ? "Hoje" : offset === 1 ? "Amanhã" : weekday.charAt(0).toUpperCase() + weekday.slice(1),
      subtitle: date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", ""),
      tone: offset === 0 ? "today" : undefined,
      items: pending.filter((task) => task.dueDate === iso)
    });
  }

  const later = pending.filter((task) => daysUntil(task.dueDate) >= 7);
  columns.push({ key: "later", title: "Depois", subtitle: "Mais de 7 dias", items: later });

  return (
    <div className="week-view" role="list" aria-label="Agenda da semana">
      {columns.map((column) => (
        <section key={column.key} className={`week-col ${column.tone ? `week-${column.tone}` : ""}`} role="listitem" aria-label={`${column.title}, ${column.items.length} tarefas`}>
          <header>
            <strong>{column.title}</strong>
            <span>{column.subtitle}</span>
            {column.items.length > 0 && <em>{column.items.length}</em>}
          </header>
          <div className="week-items">
            {column.items.length === 0 && <p className="week-empty">Livre ✨</p>}
            {column.items.map((task) => {
              const color = subjectColor(task.subject);
              return (
                <button key={task.id} type="button" className={`week-task prio-${(task.priority ?? "Média") === "Média" ? "media" : (task.priority ?? "").toLowerCase()}`}
                  style={{ borderLeftColor: color }} onClick={() => onEdit(task)} title="Clique para editar">
                  <strong>{task.title}</strong>
                  <small style={{ color }}>{task.subject}</small>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <p className="sr-only">Hoje é {todayISO()}.</p>
    </div>
  );
}
