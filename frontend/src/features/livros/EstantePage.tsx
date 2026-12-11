import { Link } from 'react-router-dom';
import { useLivros } from './useLivros';
import { useAuth } from '../../auth/contexto';
import './EstantePage.css';

export default function EstantePage() {
  const { data: livros, isLoading, isError } = useLivros();
  const { ehAutora, sessao, sair } = useAuth();

  if (isLoading) return <p className="estante-msg">Carregando livros...</p>;
  if (isError) return <p className="estante-msg">Erro ao carregar os livros.</p>;

  return (
    <main className="estante">
      <div className="estante-topo">
  <h1>A.J. Books</h1>

  <div className="estante-conta">
    {ehAutora ? (
      <>
        <span>Bem vindo, {sessao?.nome}!</span>
        <Link to="/livros/novo">+ Novo livro</Link>
        <Link to="/conta/senha">Alterar senha</Link>
        <button type="button" onClick={sair}>
          Sair
        </button>
      </>
    ) : (
      <Link to="/entrar">Entrar</Link>
    )}
  </div>
</div>

      <div className="estante-grade">
        {livros?.map((livro) => (
          <Link key={livro.id} to={`/livros/${livro.id}`} className="livro-card">
            {livro.capaUrl ? (
              <img src={livro.capaUrl} alt={`Capa de ${livro.titulo}`} />
            ) : (
              <div className="livro-capa-vazia">{livro.titulo}</div>
            )}
            <h2>{livro.titulo}</h2>
            <p>{livro.sinopse}</p>
            <span className={`livro-status ${livro.status.toLowerCase()}`}>
              {livro.status === 'PUBLICADO' ? 'Publicado' : 'Rascunho'}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}