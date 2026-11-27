import { useEffect, useRef, useState } from "react";
import type { Task } from "../types";
import Icon from "./Icon";
import ProgressRing from "./ProgressRing";

type Mode = "foco" | "pausa";

const DURATION: Record<Mode, number> = { foco: 25 * 60, pausa: 5 * 60 };

interface FocusTimerProps {
  tasks: Task[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
  onCycleEnd: (message: string) => void;
}

function format(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function beep() {
  try {
    const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    [0, 0.25, 0.5].forEach((delay) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.15, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.2);
    });
  } catch { /* áudio indisponível */ }
}

/** Cronômetro Pomodoro: 25 min de foco e 5 min de pausa, ligado a uma tarefa. */
export default function FocusTimer({ tasks, selectedId, onSelect, onCycleEnd }: FocusTimerProps) {
  const [mode, setMode] = useState<Mode>("foco");
  const [secondsLeft, setSecondsLeft] = useState(DURATION.foco);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(0);
  const originalTitle = useRef(document.title);
  const selected = tasks.find((task) => task.id === selectedId);

  // Contagem regressiva.
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  // Fim do ciclo: troca de modo e avisa o usuário.
  useEffect(() => {
    if (secondsLeft > 0) return;
    beep();
    if (mode === "foco") {
      setCycles((value) => value + 1);
      onCycleEnd(`Ciclo de foco concluído${selected ? ` em "${selected.title}"` : ""}. Hora de uma pausa de 5 minutos!`);
      setMode("pausa");
      setSecondsLeft(DURATION.pausa);
    } else {
      onCycleEnd("Pausa encerrada. Vamos para mais um ciclo de foco?");
      setMode("foco");
      setSecondsLeft(DURATION.foco);
      setRunning(false);
    }
  }, [secondsLeft, mode, selected, onCycleEnd]);

  // Mostra o tempo na aba do navegador enquanto roda.
  useEffect(() => {
    const base = originalTitle.current;
    if (running) document.title = `${format(secondsLeft)} • ${mode === "foco" ? "Foco" : "Pausa"} | StudyTask`;
    return () => { document.title = base; };
  }, [running, secondsLeft, mode]);

  function switchMode(next: Mode) {
    setMode(next);
    setSecondsLeft(DURATION[next]);
    setRunning(false);
  }

  const progress = Math.round(((DURATION[mode] - secondsLeft) / DURATION[mode]) * 100);

  return (
    <section className={`card focus-card mode-${mode}`} aria-labelledby="focus-title">
      <div className="holiday-head">
        <span className="stack-icon focus-icon"><Icon name="fire" size={18} /></span>
        <div>
          <h2 id="focus-title">Modo foco</h2>
          <p>Técnica Pomodoro: 25 min de foco, 5 de pausa</p>
        </div>
      </div>

      <div className="segmented two" role="tablist" aria-label="Tipo de ciclo">
        <button type="button" role="tab" aria-selected={mode === "foco"} className={mode === "foco" ? "active" : ""} onClick={() => switchMode("foco")}>Foco</button>
        <button type="button" role="tab" aria-selected={mode === "pausa"} className={mode === "pausa" ? "active" : ""} onClick={() => switchMode("pausa")}>Pausa</button>
      </div>

      <div className="focus-ring">
        <ProgressRing value={progress} size={150} stroke={9} display={format(secondsLeft)} label={running ? (mode === "foco" ? "focando…" : "descansando…") : "pronto"}
          color={mode === "pausa" ? "var(--green)" : undefined} />
      </div>

      <label className="field">
        <span className="field-label">Estudando agora</span>
        <select className="select" value={selectedId ?? ""} onChange={(event) => onSelect(event.target.value ? Number(event.target.value) : null)}>
          <option value="">Escolha uma tarefa (opcional)</option>
          {tasks.map((task) => <option key={task.id} value={task.id}>{task.title}</option>)}
        </select>
      </label>

      <div className="form-actions">
        <button type="button" className="button button-ghost" onClick={() => { setSecondsLeft(DURATION[mode]); setRunning(false); }} aria-label="Reiniciar cronômetro">
          <Icon name="reset" size={15} />
        </button>
        <button type="button" className="button button-primary button-block" onClick={() => setRunning(!running)}>
          <Icon name={running ? "pause" : "play"} size={15} />{running ? "Pausar" : secondsLeft < DURATION[mode] ? "Continuar" : "Iniciar"}
        </button>
      </div>
      <p className="focus-cycles" aria-live="polite">
        {cycles === 0 ? "Nenhum ciclo concluído ainda hoje." : `🔥 ${cycles} ${cycles === 1 ? "ciclo concluído" : "ciclos concluídos"} nesta sessão`}
      </p>
    </section>
  );
}
