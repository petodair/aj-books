import { Link } from 'react-router-dom';
import { useLivros } from './useLivros';
import './EstantePage.css';

export default function EstantePage() {
  const { data: livros, isLoading, isError } = useLivros();

  if (isLoading) return <p className="estante-msg">Carregando livros...</p>;
  if (isError) return <p className="estante-msg">Erro ao carregar os livros.</p>;

  return (
    <main className="estante">
      <div className="estante-topo">
        <h1>A.J. Books</h1>
        <Link to="/livros/novo">+ Novo livro</Link>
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