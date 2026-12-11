import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import { useCapitulo, useCapitulos } from './useLivro';
// @ts-ignore
import { usePreferenciasLeitor, type TemaLeitor } from "./usePreferenciasLeitor";
import './LeitorPage.css';
import { useAuth } from '../../auth/contexto';

export default function LeitorPage() {
  const { livroId = '', capituloId = '' } = useParams();
  const capitulo = useCapitulo(capituloId);
  const capitulos = useCapitulos(livroId);
  const { preferencias, aumentarFonte, diminuirFonte, mudarTema } =
    usePreferenciasLeitor();
  const { ehAutora } = useAuth();

  // Ao trocar de capítulo, volta ao topo da página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [capituloId]);

  const lista = capitulos.data ?? [];
  const indice = lista.findIndex((c) => c.id === capituloId);
  const anterior = indice > 0 ? lista[indice - 1] : undefined;
  const proximo =
    indice >= 0 && indice < lista.length - 1 ? lista[indice + 1] : undefined;

  return (
    <div className="leitor" data-tema={preferencias.tema}>
      <header className="leitor-barra">
        <Link to={`/livros/${livroId}`}>← Capítulos</Link>

        <div className="leitor-controles">
          {ehAutora && (
            <Link to={`/livros/${livroId}/capitulos/${capituloId}/editar`}>Editar</Link>
          )}
          <button onClick={diminuirFonte} aria-label="Diminuir fonte">
            A−
          </button>
          <button onClick={aumentarFonte} aria-label="Aumentar fonte">
            A+
          </button>
          <select
            value={preferencias.tema}
            onChange={(e) => mudarTema(e.target.value as TemaLeitor)}
            aria-label="Tema de leitura"
          >
            <option value="claro">Claro</option>
            <option value="sepia">Sépia</option>
            <option value="escuro">Escuro</option>
          </select>
        </div>
      </header>

      {capitulo.isLoading && <p className="leitor-msg">Carregando capítulo...</p>}
      {capitulo.isError && (
        <p className="leitor-msg">Não foi possível carregar este capítulo.</p>
      )}

      {capitulo.data && (
        <article
          className="leitor-texto"
          style={{ fontSize: `${preferencias.tamanhoFonte}px` }}
        >
          <h1>{capitulo.data.titulo}</h1>
          <ReactMarkdown>{capitulo.data.conteudoMarkdown}</ReactMarkdown>
        </article>
      )}

      <nav className="leitor-navegacao">
        {anterior ? (
          <Link to={`/livros/${livroId}/capitulos/${anterior.id}`}>
            ← {anterior.titulo}
          </Link>
        ) : (
          <span />
        )}
        {proximo ? (
          <Link to={`/livros/${livroId}/capitulos/${proximo.id}`}>
            {proximo.titulo} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}