import { useEffect, useMemo, useState } from "react";
import type { NewTask, Task } from "../types";
import { daysUntil, todayISO } from "../utils/date";

const STORAGE_KEY = "studytask-tasks";

// Tarefas de exemplo com datas relativas a hoje, para a demonstração sempre fazer sentido.
const initialTasks: Task[] = [
  { id: 1, title: "Finalizar pesquisa de Front-end", subject: "Desenvolvimento Web", dueDate: todayISO(2), status: "Pendente", priority: "Alta", notes: "Separar referências e montar os slides." },
  { id: 2, title: "Estudar para avaliação", subject: "Banco de Dados", dueDate: todayISO(6), status: "Pendente", priority: "Média", notes: "Revisar normalização e JOINs." },
  { id: 3, title: "Revisar exercícios de lista", subject: "Cálculo I", dueDate: todayISO(-1), status: "Pendente", priority: "Baixa" },
  { id: 4, title: "Projeto de modelagem UML", subject: "Engenharia de Software", dueDate: todayISO(4), status: "Pendente", priority: "Média" },
  { id: 5, title: "Entregar atividade de lógica", subject: "Algoritmos", dueDate: todayISO(-3), status: "Concluída", priority: "Média", completedAt: todayISO(-4) },
  { id: 6, title: "Resumo do capítulo 3", subject: "Banco de Dados", dueDate: todayISO(-2), status: "Concluída", priority: "Baixa", completedAt: todayISO(-2) }
];

function isTask(value: unknown): value is Task {
  const task = value as Task;
  return !!task && typeof task.id === "number" && typeof task.title === "string" && typeof task.subject === "string"
    && typeof task.dueDate === "string" && (task.status === "Pendente" || task.status === "Concluída");
}

function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialTasks;
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter(isTask) : initialTasks;
  } catch {
    return initialTasks;
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch { /* armazenamento cheio ou bloqueado */ }
  }, [tasks]);

  const stats = useMemo(() => {
    const pending = tasks.filter((task) => task.status === "Pendente");
    const completed = tasks.length - pending.length;
    const overdue = pending.filter((task) => daysUntil(task.dueDate) < 0).length;
    const dueSoon = pending.filter((task) => {
      const days = daysUntil(task.dueDate);
      return days >= 0 && days <= 3;
    }).length;
    const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
    const next = [...pending]
      .filter((task) => daysUntil(task.dueDate) >= 0)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
    const subjects = Array.from(new Set(tasks.map((task) => task.subject))).sort((a, b) => a.localeCompare(b, "pt-BR"));
    return { total: tasks.length, pending: pending.length, completed, overdue, dueSoon, progress, next, subjects };
  }, [tasks]);

  function addTask(task: NewTask) {
    setTasks((current) => [{ ...task, id: Date.now(), status: "Pendente", createdAt: todayISO() }, ...current]);
  }

  function updateTask(id: number, changes: NewTask) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...changes } : task)));
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => {
      if (task.id !== id) return task;
      return task.status === "Pendente"
        ? { ...task, status: "Concluída", completedAt: todayISO() }
        : { ...task, status: "Pendente", completedAt: undefined };
    }));
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function restoreTasks(restored: Task[]) {
    setTasks((current) => {
      const ids = new Set(restored.map((task) => task.id));
      return [...restored, ...current.filter((task) => !ids.has(task.id))];
    });
  }

  /** Remove as concluídas e devolve a lista removida (para permitir desfazer). */
  function clearCompleted() {
    const removed = tasks.filter((task) => task.status === "Concluída");
    setTasks((current) => current.filter((task) => task.status !== "Concluída"));
    return removed;
  }

  /** Substitui as tarefas por uma lista importada; devolve quantas eram válidas. */
  function importTasks(data: unknown) {
    if (!Array.isArray(data)) throw new Error("O arquivo não contém uma lista de tarefas.");
    const valid = data.filter(isTask);
    if (valid.length === 0) throw new Error("Nenhuma tarefa válida foi encontrada no arquivo.");
    setTasks(valid);
    return valid.length;
  }

  return { tasks, stats, addTask, updateTask, toggleTask, deleteTask, restoreTasks, clearCompleted, importTasks };
}
