import { forwardRef, useImperativeHandle, useRef, useState, type FormEvent } from "react";
import type { NewTask, TaskPriority } from "../types";
import { todayISO } from "../utils/date";
import { subjectColor } from "../utils/subjects";
import Icon from "./Icon";

interface TaskFormProps {
  onSubmit: (task: NewTask) => void;
  initial?: NewTask;
  subjects?: string[];
  variant?: "card" | "plain";
  submitLabel?: string;
  onCancel?: () => void;
}

export interface TaskFormHandle {
  focus: () => void;
}

type Errors = Partial<Record<"title" | "subject" | "dueDate", string>>;

const priorities: TaskPriority[] = ["Baixa", "Média", "Alta"];
const TITLE_MAX = 60;
const NOTES_MAX = 200;
const quickDates = [
  { label: "Hoje", offset: 0 },
  { label: "Amanhã", offset: 1 },
  { label: "Em 1 semana", offset: 7 }
];

const TaskForm = forwardRef<TaskFormHandle, TaskFormProps>(function TaskForm(
  { onSubmit, initial, subjects = [], variant = "card", submitLabel = "Adicionar tarefa", onCancel },
  ref
) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [subject, setSubject] = useState(initial?.subject ?? "");
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? "");
  const [priority, setPriority] = useState<TaskPriority>(initial?.priority ?? "Média");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [showNotes, setShowNotes] = useState(!!initial?.notes);
  const [errors, setErrors] = useState<Errors>({});
  const titleRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({ focus: () => titleRef.current?.focus() }));

  function validate(): Errors {
    const next: Errors = {};
    if (!title.trim()) next.title = "Dê um nome para a atividade.";
    if (!subject.trim()) next.subject = "Informe a disciplina.";
    if (!dueDate) next.dueDate = "Escolha a data de entrega.";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      titleRef.current?.focus();
      return;
    }
    onSubmit({ title: title.trim(), subject: subject.trim(), dueDate, priority, notes: notes.trim() || undefined });
    if (!initial) {
      setTitle(""); setSubject(""); setDueDate(""); setPriority("Média"); setNotes(""); setShowNotes(false);
      titleRef.current?.focus();
    }
  }

  const listId = initial ? "subjects-edit" : "subjects-new";

  return (
    <form className={`task-form ${variant === "card" ? "card" : "plain"}`} onSubmit={handleSubmit} noValidate>
      {variant === "card" && (
        <div className="form-head">
          <span className="form-icon"><Icon name="plus" size={18} /></span>
          <div>
            <h2>Nova tarefa</h2>
            <p>Atalho: tecle <kbd>N</kbd> para começar</p>
          </div>
        </div>
      )}

      <label className="field">
        <span className="field-label">Nome da atividade <em>{title.length}/{TITLE_MAX}</em></span>
        <input ref={titleRef} value={title} maxLength={TITLE_MAX} aria-invalid={!!errors.title}
          onChange={(event) => { setTitle(event.target.value); setErrors((e) => ({ ...e, title: undefined })); }}
          placeholder="Ex.: Trabalho final de React" />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </label>

      <label className="field">
        <span className="field-label">Disciplina</span>
        <span className="input-dot">
          <i style={{ background: subject.trim() ? subjectColor(subject) : "var(--border-strong)" }} />
          <input value={subject} list={listId} aria-invalid={!!errors.subject}
            onChange={(event) => { setSubject(event.target.value); setErrors((e) => ({ ...e, subject: undefined })); }}
            placeholder="Ex.: Front-end Frameworks" />
        </span>
        <datalist id={listId}>{subjects.map((item) => <option key={item} value={item} />)}</datalist>
        {errors.subject && <small className="field-error">{errors.subject}</small>}
      </label>

      <div className="field">
        <label className="field-label" htmlFor={`${listId}-date`}>Data de entrega</label>
        <input id={`${listId}-date`} type="date" value={dueDate} aria-invalid={!!errors.dueDate}
          onChange={(event) => { setDueDate(event.target.value); setErrors((e) => ({ ...e, dueDate: undefined })); }} />
        <div className="quick-dates">
          {quickDates.map((item) => {
            const value = todayISO(item.offset);
            return (
              <button key={item.label} type="button" className={`chip chip-sm ${dueDate === value ? "active" : ""}`}
                onClick={() => { setDueDate(value); setErrors((e) => ({ ...e, dueDate: undefined })); }}>{item.label}</button>
            );
          })}
        </div>
        {errors.dueDate && <small className="field-error">{errors.dueDate}</small>}
      </div>

      <div className="field">
        <span className="field-label">Prioridade</span>
        <div className="segmented" role="radiogroup" aria-label="Prioridade">
          {priorities.map((item) => (
            <button key={item} type="button" role="radio" aria-checked={priority === item}
              className={`seg-${item === "Média" ? "media" : item.toLowerCase()} ${priority === item ? "active" : ""}`}
              onClick={() => setPriority(item)}>{item}</button>
          ))}
        </div>
      </div>

      {showNotes ? (
        <label className="field">
          <span className="field-label">Anotações <em>{notes.length}/{NOTES_MAX}</em></span>
          <textarea value={notes} maxLength={NOTES_MAX} rows={3} onChange={(event) => setNotes(event.target.value)}
            placeholder="Ex.: capítulos para revisar, link do material..." />
        </label>
      ) : (
        <button type="button" className="link-button" onClick={() => setShowNotes(true)}><Icon name="note" size={14} />Adicionar anotação</button>
      )}

      <div className="form-actions">
        {onCancel && <button className="button button-ghost" type="button" onClick={onCancel}>Cancelar</button>}
        <button className={`button button-primary ${onCancel ? "" : "button-block"}`} type="submit">
          <Icon name={initial ? "check" : "plus"} size={16} />{submitLabel}
        </button>
      </div>
    </form>
  );
});

export default TaskForm;
