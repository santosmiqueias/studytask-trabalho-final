import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import { useUser } from "../context/UserContext";
import { firstName, initials } from "../utils/subjects";

export default function Login() {
  const { user, login, logout } = useUser();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) return setError("Informe seu nome (pelo menos 2 letras).");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Digite um e-mail válido, como voce@email.com.");
    if (password.length < 4) return setError("A senha precisa ter pelo menos 4 caracteres.");
    login({ name: name.trim(), email: email.trim() });
    navigate("/dashboard");
  }

  return (
    <main className="auth">
      <section className="auth-aside" aria-hidden="true">
        <div className="auth-aside-inner">
          <span className="pill pill-light"><Icon name="sparkles" size={14} />Área do estudante</span>
          <h2>Sua rotina de estudos, finalmente sob controle.</h2>
          <ul>
            <li><Icon name="check" size={16} />Prazos com avisos claros</li>
            <li><Icon name="check" size={16} />Agenda da semana e modo foco</li>
            <li><Icon name="check" size={16} />Progresso por disciplina</li>
          </ul>
          <blockquote>“Abri o painel e em 5 segundos sabia o que precisava fazer hoje.”<cite>— estudante de exemplo</cite></blockquote>
        </div>
      </section>

      <section className="auth-main">
        <div className="auth-card">
          {user ? (
            <div className="signed-in">
              <span className="avatar avatar-lg">{initials(user.name)}</span>
              <span className="eyebrow">VOCÊ JÁ ESTÁ CONECTADO</span>
              <h1>Olá, {firstName(user.name)}!</h1>
              <p className="muted">Conectado como <strong>{user.email}</strong>.</p>
              <Link to="/dashboard" className="button button-primary button-block button-lg">Ir para o meu painel<Icon name="arrow" size={16} /></Link>
              <button type="button" className="button button-ghost button-block" onClick={logout}><Icon name="logout" size={16} />Sair da conta</button>
            </div>
          ) : (
            <>
              <span className="eyebrow">BEM-VINDO</span>
              <h1>Entre no StudyTask</h1>
              <p className="muted">Seu nome será usado para personalizar o painel.</p>

              <form className="form" onSubmit={handleSubmit} noValidate>
                <label className="field">
                  <span className="field-label">Nome</span>
                  <span className="input-icon"><Icon name="user" size={16} />
                    <input value={name} onChange={(event) => { setName(event.target.value); setError(""); }} placeholder="Como quer ser chamado?" autoComplete="name" />
                  </span>
                </label>
                <label className="field">
                  <span className="field-label">E-mail</span>
                  <span className="input-icon"><Icon name="mail" size={16} />
                    <input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} placeholder="voce@email.com" autoComplete="email" />
                  </span>
                </label>
                <label className="field">
                  <span className="field-label">Senha</span>
                  <span className="input-icon"><Icon name="lock" size={16} />
                    <input type={showPassword ? "text" : "password"} value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} placeholder="Mínimo de 4 caracteres" autoComplete="current-password" />
                    <button type="button" className="input-action" onClick={() => setShowPassword(!showPassword)} aria-pressed={showPassword}>{showPassword ? "Ocultar" : "Mostrar"}</button>
                  </span>
                </label>
                {error && <p className="field-error" role="alert">{error}</p>}
                <button className="button button-primary button-block button-lg" type="submit">Entrar</button>
              </form>

              <div className="divider"><span>ou</span></div>
              <Link to="/dashboard" className="button button-ghost button-block">Continuar sem entrar<Icon name="arrow" size={16} /></Link>
              <p className="fine-print"><Icon name="lock" size={12} />Demonstração: a senha não é verificada nem armazenada. Apenas nome e e-mail ficam no seu navegador.</p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
