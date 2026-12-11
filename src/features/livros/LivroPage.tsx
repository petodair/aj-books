import { Link, useParams } from 'react-router-dom';
import { useCapitulos, useLivro } from './useLivro';
import './LivroPage.css';
import { useAuth } from '../../auth/contexto';

export default function LivroPage() {
  const { id = '' } = useParams();
  const livro = useLivro(id);
  const capitulos = useCapitulos(id);
  const { ehAutora } = useAuth();

  if (livro.isLoading) return <p className="livro-msg">Carregando...</p>;
  if (livro.isError || !livro.data) {
    return (
      <p className="livro-msg">
        Livro não encontrado. <Link to="/">Voltar à estante</Link>
      </p>
    );
  }

  const { fundoUrl } = livro.data;

  return (
    <div
      className={`livro-fundo${fundoUrl ? ' com-imagem' : ''}`}
      style={
        fundoUrl
          ? {
            backgroundImage: `linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.55)), url("${fundoUrl}")`,
          }
          : undefined
      }
    >
      <main className="livro-pagina">
        <Link to="/">← Voltar à estante</Link>

        <h1>{livro.data.titulo}</h1>
        <p className="livro-sinopse">{livro.data.sinopse}</p>

        {ehAutora && (
          <div className="livro-acoes">
            <Link to={`/livros/${id}/editar`}>Editar livro</Link>
            <Link to={`/livros/${id}/capitulos/novo`}>+ Novo capítulo</Link>
            <Link to={`/livros/${id}/importar`}>Importar de .docx</Link>
          </div>
        )}

        <h2>Capítulos</h2>
        {capitulos.isLoading && <p>Carregando capítulos...</p>}
        {capitulos.isError && <p>Erro ao carregar os capítulos.</p>}
        {capitulos.data?.length === 0 && (
          <p>Este livro ainda não tem capítulos.</p>
        )}

        <ol className="capitulos-lista">
          {capitulos.data?.map((capitulo) => (
            <li key={capitulo.id}>
              <Link to={`/livros/${id}/capitulos/${capitulo.id}`}>
                {capitulo.titulo}
              </Link>{' '}
              {ehAutora && (
                <>
                  {' '}
                  <Link to={`/livros/${id}/capitulos/${capitulo.id}/editar`}>(editar)</Link>
                </>
              )}
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}