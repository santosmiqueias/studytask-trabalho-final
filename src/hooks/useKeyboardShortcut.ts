import { useEffect, useRef } from "react";

/**
 * Executa uma ação ao pressionar uma tecla, ignorando quando o usuário está digitando
 * em um campo (exceto para Escape).
 */
export function useKeyboardShortcut(key: string, action: (event: KeyboardEvent) => void) {
  const actionRef = useRef(action);
  actionRef.current = action;

  useEffect(() => {
    function handle(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
      if (typing && key !== "Escape") return;
      if (event.key.toLowerCase() === key.toLowerCase()) actionRef.current(event);
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [key]);
}
