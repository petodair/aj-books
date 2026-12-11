import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ErroHttp } from '../api/http';
import '../features/livros/Formularios.css';
import { useAuth } from './contexto';

export default function LoginPage() {
  const { entrar, ehAutora } = useAuth();
  const location = useLocation();
  const destino = (location.state as { de?: string } | null)?.de ?? '/';

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  // Depois do login com sucesso, ehAutora vira true e o usuário segue para o destino
  if (ehAutora) return <Navigate to={destino} replace />;

  async function aoEnviar(e: FormEvent) {
    e.preventDefault();
    setErro('');
    setEnviando(true);
    try {
      await entrar(email.trim(), senha);
    } catch (falha) {
      setErro(
        falha instanceof ErroHttp && falha.status === 401
          ? 'E-mail ou senha inválidos.'
          : 'Não foi possível entrar. Tente novamente.',
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="form-pagina">
      <Link to="/">← Voltar à estante</Link>
      <h1>Entrar</h1>
      <p>Área da autora.</p>

      <form className="form" onSubmit={aoEnviar}>
        <label>
          E-mail
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </label>

        <label>
          Senha
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        {erro && <p className="form-erro">{erro}</p>}

        <div className="form-acoes">
          <button type="submit" disabled={enviando}>
            {enviando ? 'Entrando...' : 'Entrar'}
          </button>
        </div>
      </form>
    </main>
  );
}