import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { trocarSenha } from '../api/auth';
import { ErroHttp } from '../api/http';
import '../features/livros/Formularios.css';

export default function TrocarSenhaPage() {
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function aoEnviar(e: FormEvent) {
    e.preventDefault();
    setErro('');
    setSucesso(false);

    if (novaSenha !== confirmacao) {
      setErro('A confirmação não confere com a nova senha.');
      return;
    }
    if (novaSenha === senhaAtual) {
      setErro('A nova senha deve ser diferente da atual.');
      return;
    }

    setEnviando(true);
    try {
      await trocarSenha(senhaAtual, novaSenha);
      setSenhaAtual('');
      setNovaSenha('');
      setConfirmacao('');
      setSucesso(true);
    } catch (falha) {
      if (falha instanceof ErroHttp && falha.status === 403) {
        setErro('Senha atual incorreta.');
      } else if (falha instanceof ErroHttp && falha.status === 400) {
        setErro('A nova senha precisa ter entre 10 e 64 caracteres.');
      } else {
        setErro('Não foi possível alterar a senha. Tente novamente.');
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="form-pagina">
      <Link to="/">← Voltar à estante</Link>
      <h1>Alterar senha</h1>
      <p>Use pelo menos 10 caracteres. Uma frase longa é fácil de lembrar e difícil de adivinhar.</p>

      <form className="form" onSubmit={aoEnviar}>
        <label>
          Senha atual
          <input
            type="password"
            value={senhaAtual}
            onChange={(e) => setSenhaAtual(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        <label>
          Nova senha
          <input
            type="password"
            value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)}
            autoComplete="new-password"
            minLength={10}
            maxLength={64}
            required
          />
        </label>

        <label>
          Confirmar nova senha
          <input
            type="password"
            value={confirmacao}
            onChange={(e) => setConfirmacao(e.target.value)}
            autoComplete="new-password"
            minLength={10}
            maxLength={64}
            required
          />
        </label>

        {erro && <p className="form-erro">{erro}</p>}
        {sucesso && <p>Senha alterada com sucesso.</p>}

        <div className="form-acoes">
          <button type="submit" disabled={enviando}>
            {enviando ? 'Salvando...' : 'Alterar senha'}
          </button>
        </div>
      </form>
    </main>
  );
}