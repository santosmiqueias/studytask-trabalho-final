import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { initials } from "../utils/subjects";
import Icon from "./Icon";

const links = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/dashboard", label: "Painel" },
  { to: "/contato", label: "Contato" }
];

type Theme = "light" | "dark";

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem("studytask-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch { /* armazenamento indisponível */ }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const { user, logout } = useUser();
  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setProfileOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("studytask-theme", theme); } catch { /* ignora */ }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!profileOpen) return;
    const close = (event: MouseEvent) => { if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [profileOpen]);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner">
        <NavLink to="/" className="brand" aria-label="StudyTask — página inicial">
          <span className="brand-icon"><Icon name="check" size={18} /></span>
          StudyTask
        </NavLink>

        <nav className={`nav ${open ? "open" : ""}`} aria-label="Navegação principal">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"}>{link.label}</NavLink>
          ))}
          {user ? (
            <button type="button" className="nav-logout" onClick={handleLogout}><Icon name="logout" size={15} />Sair</button>
          ) : (
            <NavLink to="/login" className="nav-cta">Entrar</NavLink>
          )}
        </nav>

        <div className="header-actions">
          <button className="icon-button" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"} title="Alternar tema">
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          {user && (
            <div className="profile" ref={profileRef}>
              <button type="button" className="avatar" onClick={() => setProfileOpen(!profileOpen)} aria-haspopup="menu" aria-expanded={profileOpen}
                aria-label={`Conta de ${user.name}`} title={user.name}>{initials(user.name)}</button>
              {profileOpen && (
                <div className="menu-panel profile-panel" role="menu">
                  <div className="profile-info"><strong>{user.name}</strong><small>{user.email}</small></div>
                  <Link to="/dashboard" role="menuitem"><Icon name="list" size={15} />Meu painel</Link>
                  <button type="button" role="menuitem" className="danger" onClick={handleLogout}><Icon name="logout" size={15} />Sair</button>
                </div>
              )}
            </div>
          )}
          <button className="icon-button menu-toggle" type="button" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
