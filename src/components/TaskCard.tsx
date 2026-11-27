import { useState } from "react";
import type { Holiday, Task } from "../types";
import { formatDate, getDueInfo } from "../utils/date";
import { subjectColor } from "../utils/subjects";
import Icon from "./Icon";
import TaskBadge from "./TaskBadge";

interface TaskCardProps {
  task: Task;
  holiday?: Holiday;
  focused?: boolean;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
  onFocus: (task: Task) => void;
}

export default function TaskCard({ task, holiday, focused, onToggle, onDelete, onEdit, onFocus }: TaskCardProps) {
  const [confirming, setConfirming] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const due = getDueInfo(task);
  const done = task.status === "Concluída";
  const priority = task.priority ?? "Média";
  const color = subjectColor(task.subject);

  return (
    <article className={`task-card due-${due.tone} ${done ? "is-done" : ""} ${focused ? "is-focused" : ""}`}>
      <button className="task-check" type="button" onClick={() => onToggle(task.id)}
        aria-label={done ? `Reabrir "${task.title}"` : `Concluir "${task.title}"`} title={done ? "Reabrir tarefa" : "Marcar como concluída"}>
        <Icon name="check" size={14} />
      </button>

      <div className="task-body">
        <div className="task-main">
          <h3>{task.title}</h3>
          <TaskBadge due={due} />
          {focused && <span className="badge badge-focus"><Icon name="fire" size={12} />Em foco</span>}
        </div>
        <div className="task-meta">
          <span className="subject-tag" style={{ color, background: `${color}1a` }}><i style={{ background: color }} />{task.subject}</span>
          <span><Icon name="calendar" size={13} />{formatDate(task.dueDate)}</span>
          <span className={`priority priority-${priority === "Média" ? "media" : priority.toLowerCase()}`}><Icon name="flag" size={13} />Prioridade {priority.toLowerCase()}</span>
          {holiday && !done && <span className="holiday-flag" title="A data de entrega é um feriado nacional"><Icon name="sparkles" size={13} />Feriado: {holiday.name}</span>}
          {task.notes && (
            <button type="button" className="meta-button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
              <Icon name="note" size={13} />{expanded ? "Ocultar anotação" : "Ver anotação"}
            </button>
          )}
        </div>
        {expanded && task.notes && <p className="task-notes">{task.notes}</p>}
      </div>

      <div className="task-actions">
        {confirming ? (
          <div className="confirm" role="group" aria-label="Confirmar exclusão">
            <span>Excluir?</span>
            <button type="button" className="button button-danger button-sm" onClick={() => onDelete(task.id)}>Sim</button>
            <button type="button" className="button button-ghost button-sm" onClick={() => setConfirming(false)}>Não</button>
          </div>
        ) : (
          <>
            <button type="button" className="button button-soft button-sm" onClick={() => onToggle(task.id)}>
              <Icon name={done ? "undo" : "check"} size={14} />{done ? "Reabrir" : "Concluir"}
            </button>
            {!done && (
              <button type="button" className="icon-button" onClick={() => onFocus(task)} aria-label={`Estudar "${task.title}" no modo foco`} title="Modo foco (Pomodoro)">
                <Icon name="clock" size={16} />
              </button>
            )}
            <button type="button" className="icon-button" onClick={() => onEdit(task)} aria-label={`Editar "${task.title}"`} title="Editar tarefa">
              <Icon name="edit" size={16} />
            </button>
            <button type="button" className="icon-button danger" onClick={() => setConfirming(true)} aria-label={`Excluir "${task.title}"`} title="Excluir tarefa">
              <Icon name="trash" size={16} />
            </button>
          </>
        )}
      </div>
    </article>
  );
}
