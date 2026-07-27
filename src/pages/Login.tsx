import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // A autenticação real ainda não existe no backend (ver README).
    // Por enquanto, qualquer preenchimento libera o acesso.
    localStorage.setItem("sigt_usuario", email || "usuario");
    navigate("/");
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>SIGT</h1>
        <p className="subtitle">Sistema Integrado de Gestão de Turmas</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <label>
            <span className="subtitle" style={{ margin: 0 }}>
              E-mail
            </span>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="coordenador@cep.edu.br"
              style={{ width: "100%" }}
            />
          </label>
          <label>
            <span className="subtitle" style={{ margin: 0 }}>
              Senha
            </span>
            <input
              type="text"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              style={{ width: "100%" }}
            />
          </label>
          <button className="btn" type="submit" style={{ marginTop: 8 }}>
            Entrar
          </button>
        </div>
      </form>
    </div>
  );
}
