import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import FocusTimer from "../components/FocusTimer";
import HolidayCard from "../components/HolidayCard";
import Icon from "../components/Icon";
import Modal from "../components/Modal";
import ProgressRing from "../components/ProgressRing";
import StatCard from "../components/StatCard";
import SubjectStats from "../components/SubjectStats";
import TaskCard from "../components/TaskCard";
import TaskForm, { type TaskFormHandle } from "../components/TaskForm";
import Toast, { type ToastData } from "../components/Toast";
import WeekView from "../components/WeekView";
import { useUser } from "../context/UserContext";
import { useHolidays } from "../hooks/useHolidays";
import { useKeyboardShortcut } from "../hooks/useKeyboardShortcut";
import { useTasks } from "../hooks/useTasks";
import type { NewTask, Task } from "../types";
import { formatDate, getDueInfo, greeting, todayISO } from "../utils/date";
import { firstName, subjectColor } from "../utils/subjects";

type Filter = "Todas" | "Pendente" | "Concluída";
type Sort = "prazo" | "prioridade" | "recentes";
type View = "lista" | "semana";

const priorityWeight = { Alta: 0, Média: 1, Baixa: 2 } as const;

function motivation(progress: number, overdue: number, total: number) {
  if (total === 0) return "Comece cadastrando sua primeira atividade ao lado.";
  if (overdue > 0) return `Você tem ${overdue} ${overdue === 1 ? "tarefa atrasada" : "tarefas atrasadas"}. Que tal começar por ${overdue === 1 ? "ela" : "elas"}?`;
  if (progress === 100) return "Tudo concluído! Aproveite o descanso — você mereceu.";
  if (progress >= 50) return "Mais da metade feita. Continue nesse ritmo!";
  return "Um passo de cada vez: foque na próxima entrega.";
}

export default function Dashboard() {
  const { tasks, stats, addTask, updateTask, toggleTask, deleteTask, restoreTasks, clearCompleted, importTasks } = useTasks();
  const { user } = useUser();
  const holidays = useHolidays();
  const [filter, setFilter] = useState<Filter>("Todas");
  const [subjectFilter, setSubjectFilter] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("prazo");
  const [view, setView] = useState<View>("lista");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<ToastData | null>(null);
  const [editing, setEditing] = useState<Task | null>(null);
  const [focusId, setFocusId] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const formRef = useRef<TaskFormHandle>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const notify = useCallback((message: string, tone: ToastData["tone"] = "success", onAction?: () => void) => {
    setToast({ id: Date.now(), message, tone, onAction });
  }, []);
  const closeToast = useCallback(() => setToast(null), []);
  const closeModal = useCallback(() => setEditing(null), []);
  const onCycleEnd = useCallback((message: string) => notify(message, "info"), [notify]);

  useKeyboardShortcut("n", (event) => { event.preventDefault(); setView("lista"); formRef.current?.focus(); });
  useKeyboardShortcut("/", (event) => { event.preventDefault(); searchRef.current?.focus(); });

  // Fecha o menu "Mais" ao clicar fora dele.
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: MouseEvent) => { if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  // Se a disciplina filtrada deixar de existir, remove o filtro.
  useEffect(() => {
    if (subjectFilter && !stats.subjects.includes(subjectFilter)) setSubjectFilter(null);
  }, [stats.subjects, subjectFilter]);

  const visibleTasks = useMemo(() => {
    const term = query.trim().toLowerCase();
    return tasks
      .filter((task) => filter === "Todas" || task.status === filter)
      .filter((task) => !subjectFilter || task.subject === subjectFilter)
      .filter((task) => !term || `${task.title} ${task.subject} ${task.notes ?? ""}`.toLowerCase().includes(term))
      .sort((a, b) => {
        if (sort === "recentes") return b.id - a.id;
        if (a.status !== b.status) return a.status === "Pendente" ? -1 : 1;
        if (sort === "prioridade") return priorityWeight[a.priority ?? "Média"] - priorityWeight[b.priority ?? "Média"] || a.dueDate.localeCompare(b.dueDate);
        return a.dueDate.localeCompare(b.dueDate);
      });
  }, [tasks, filter, subjectFilter, sort, query]);

  const pendingTasks = useMemo(() => tasks.filter((task) => task.status === "Pendente"), [tasks]);

  function handleAdd(task: NewTask) {
    addTask(task);
    notify(`"${task.title}" foi adicionada à sua lista.`);
  }

  function handleEdit(changes: NewTask) {
    if (!editing) return;
    updateTask(editing.id, changes);
    notify(`"${changes.title}" foi atualizada.`);
    setEditing(null);
  }

  function handleToggle(id: number) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;
    toggleTask(id);
    const completing = task.status === "Pendente";
    if (completing && focusId === id) setFocusId(null);
    const allDone = completing && stats.pending === 1;
    notify(
      allDone ? "🎉 Parabéns! Você concluiu todas as tarefas." : completing ? `Boa! "${task.title}" foi concluída.` : `"${task.title}" voltou para pendentes.`,
      completing ? "success" : "info",
      () => toggleTask(id)
    );
  }

  function handleDelete(id: number) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;
    deleteTask(id);
    if (focusId === id) setFocusId(null);
    notify(`"${task.title}" foi excluída.`, "danger", () => restoreTasks([task]));
  }

  function handleFocus(task: Task) {
    setFocusId(task.id);
    document.getElementById("focus-title")?.scrollIntoView({ behavior: "smooth", block: "center" });
    notify(`Modo foco preparado para "${task.title}". Clique em Iniciar quando estiver pronto.`, "info");
  }

  function handleClearCompleted() {
    setMenuOpen(false);
    const removed = clearCompleted();
    if (removed.length === 0) return notify("Não há tarefas concluídas para limpar.", "info");
    notify(`${removed.length} ${removed.length === 1 ? "tarefa concluída removida" : "tarefas concluídas removidas"}.`, "danger", () => restoreTasks(removed));
  }

  function handleExport() {
    setMenuOpen(false);
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `studytask-backup-${todayISO()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify(`Backup com ${tasks.length} tarefas baixado.`);
  }

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const previous = tasks;
    try {
      const count = importTasks(JSON.parse(await file.text()));
      notify(`${count} tarefas importadas de "${file.name}".`, "success", () => importTasks(previous));
    } catch (error) {
      notify(error instanceof Error && !(error instanceof SyntaxError) ? error.message : "Arquivo inválido: escolha um backup .json do StudyTask.", "danger");
    }
  }

  const counts: Record<Filter, number> = { Todas: stats.total, Pendente: stats.pending, Concluída: stats.completed };
  const nextDue = stats.next ? getDueInfo(stats.next) : null;
  const hasFilters = !!query || !!subjectFilter || filter !== "Todas";

  return (
    <main className="page dashboard">
      <section className="overview card">
        <div className="overview-copy">
          <span className="eyebrow">SEU ESPAÇO DE ESTUDOS</span>
          <h1>{greeting()}, {user ? firstName(user.name) : "estudante"}!</h1>
          <p>{motivation(stats.progress, stats.overdue, stats.total)}</p>
          <div className="overview-row">
            {stats.next && nextDue && (
              <div className="next-up">
                <span className="next-label"><Icon name="target" size={14} />Próxima entrega</span>
                <strong>{stats.next.title}</strong>
                <span>{stats.next.subject} • {formatDate(stats.next.dueDate)} • <b className={`text-${nextDue.tone}`}>{nextDue.label}</b></span>
              </div>
            )}
            {!user && (
              <Link to="/login" className="personalize"><Icon name="user" size={16} /><span><strong>Personalize seu painel</strong>Entre com seu nome para uma saudação só sua</span></Link>
            )}
          </div>
        </div>
        <ProgressRing value={stats.progress} size={136} />
      </section>

      <div className="stats-grid">
        <StatCard label="Total" value={stats.total} description="Atividades cadastradas" tone="blue" icon="list" />
        <StatCard label="Pendentes" value={stats.pending} description={stats.dueSoon ? `${stats.dueSoon} vencem em até 3 dias` : "Nada urgente no momento"} tone="orange" icon="clock" />
        <StatCard label="Atrasadas" value={stats.overdue} description={stats.overdue ? "Precisam da sua atenção" : "Nenhum prazo perdido"} tone="red" icon="alert" />
        <StatCard label="Concluídas" value={stats.completed} description={`${stats.progress}% do total`} tone="green" icon="check" />
      </div>

      <div className="dashboard-layout">
        <aside className="dashboard-aside">
          <TaskForm ref={formRef} onSubmit={handleAdd} subjects={stats.subjects} />
          <FocusTimer tasks={pendingTasks} selectedId={focusId} onSelect={setFocusId} onCycleEnd={onCycleEnd} />
          <HolidayCard holidays={holidays.upcoming} status={holidays.status} error={holidays.error} onRetry={holidays.retry} />
          <div className="card tip">
            <Icon name="keyboard" size={16} />
            <p><strong>Atalhos:</strong> <kbd>N</kbd> nova tarefa • <kbd>/</kbd> buscar • <kbd>Esc</kbd> fechar janelas</p>
          </div>
        </aside>

        <section className="task-list-section" aria-labelledby="list-title">
          <div className="list-heading">
            <div>
              <h2 id="list-title">Minhas atividades</h2>
              <p>{view === "lista" ? `${visibleTasks.length} de ${stats.total} ${stats.total === 1 ? "tarefa exibida" : "tarefas exibidas"}` : "Agenda dos próximos 7 dias"}</p>
            </div>
            <div className="heading-actions">
              <div className="view-toggle" role="tablist" aria-label="Modo de visualização">
                <button type="button" role="tab" aria-selected={view === "lista"} className={view === "lista" ? "active" : ""} onClick={() => setView("lista")}><Icon name="list" size={15} />Lista</button>
                <button type="button" role="tab" aria-selected={view === "semana"} className={view === "semana" ? "active" : ""} onClick={() => setView("semana")}><Icon name="columns" size={15} />Semana</button>
              </div>
              <div className="menu" ref={menuRef}>
                <button type="button" className="icon-button" aria-haspopup="menu" aria-expanded={menuOpen} aria-label="Mais opções" onClick={() => setMenuOpen(!menuOpen)}>
                  <Icon name="more" size={18} />
                </button>
                {menuOpen && (
                  <div className="menu-panel" role="menu">
                    <button type="button" role="menuitem" onClick={handleExport}><Icon name="download" size={15} />Exportar backup (.json)</button>
                    <button type="button" role="menuitem" onClick={() => { setMenuOpen(false); fileRef.current?.click(); }}><Icon name="upload" size={15} />Importar backup</button>
                    <button type="button" role="menuitem" className="danger" onClick={handleClearCompleted}><Icon name="trash" size={15} />Limpar concluídas</button>
                  </div>
                )}
                <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={handleImport} />
              </div>
            </div>
          </div>

          {view === "semana" ? (
            <WeekView tasks={tasks} onEdit={setEditing} />
          ) : (
            <>
              <div className="toolbar">
                <label className="search">
                  <Icon name="search" size={16} />
                  <input ref={searchRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por tarefa, disciplina ou anotação" aria-label="Buscar tarefas" />
                  <kbd>/</kbd>
                </label>
                <label className="sort">
                  Ordenar
                  <select className="select" value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
                    <option value="prazo">Prazo</option>
                    <option value="prioridade">Prioridade</option>
                    <option value="recentes">Mais recentes</option>
                  </select>
                </label>
              </div>

              <div className="toolbar">
                <div className="tabs" role="tablist" aria-label="Filtrar por status">
                  {(Object.keys(counts) as Filter[]).map((item) => (
                    <button key={item} type="button" role="tab" aria-selected={filter === item}
                      className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>
                      {item === "Todas" ? "Todas" : item === "Pendente" ? "Pendentes" : "Concluídas"}
                      <span className="count">{counts[item]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {stats.subjects.length > 1 && (
                <div className="subject-filter" role="group" aria-label="Filtrar por disciplina">
                  <button type="button" className={`chip chip-sm ${!subjectFilter ? "active" : ""}`} onClick={() => setSubjectFilter(null)}>Todas as disciplinas</button>
                  {stats.subjects.map((subject) => (
                    <button key={subject} type="button" className={`chip chip-sm chip-subject ${subjectFilter === subject ? "active" : ""}`}
                      style={{ "--subject": subjectColor(subject) } as React.CSSProperties}
                      onClick={() => setSubjectFilter(subjectFilter === subject ? null : subject)} aria-pressed={subjectFilter === subject}>
                      <i />{subject}
                    </button>
                  ))}
                </div>
              )}

              {visibleTasks.length > 0 ? (
                <div className="task-list">
                  {visibleTasks.map((task) => (
                    <TaskCard key={task.id} task={task} holiday={holidays.holidayByDate.get(task.dueDate)} focused={focusId === task.id}
                      onToggle={handleToggle} onDelete={handleDelete} onEdit={setEditing} onFocus={handleFocus} />
                  ))}
                </div>
              ) : hasFilters && stats.total > 0 ? (
                <EmptyState icon="search" title="Nada encontrado com esses filtros" description={query ? `Nenhuma tarefa corresponde a "${query}".` : "Tente outra combinação de status ou disciplina."}
                  action={<button type="button" className="button button-soft" onClick={() => { setQuery(""); setSubjectFilter(null); setFilter("Todas"); }}>Limpar filtros</button>} />
              ) : (
                <EmptyState title="Nenhuma tarefa por aqui" description="Cadastre sua primeira atividade no formulário ao lado ou tecle N."
                  action={<button type="button" className="button button-primary" onClick={() => formRef.current?.focus()}><Icon name="plus" size={16} />Criar tarefa</button>} />
              )}
            </>
          )}

          <SubjectStats tasks={tasks} />
        </section>
      </div>

      <Modal open={!!editing} title="Editar tarefa" description="Altere o que precisar e salve." onClose={closeModal}>
        {editing && (
          <TaskForm key={editing.id} variant="plain" initial={editing} subjects={stats.subjects} submitLabel="Salvar alterações" onSubmit={handleEdit} onCancel={closeModal} />
        )}
      </Modal>

      <Toast toast={toast} onClose={closeToast} />
    </main>
  );
}
