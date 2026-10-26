import { useState, type FormEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Capitulo } from '../../types/livro';
import { useCapitulo } from './useLivro';
import { useExcluirCapitulo, useSalvarCapitulo } from './useMutacoes';
import './Formularios.css';

export default function CapituloFormPage() {
  const { livroId = '', capituloId } = useParams();
  const capitulo = useCapitulo(capituloId ?? '');

  if (capituloId && capitulo.isLoading) {
    return <p className="form-pagina">Carregando...</p>;
  }
  if (capituloId && capitulo.isError) {
    return (
      <p className="form-pagina">
        Capítulo não encontrado. <Link to={`/livros/${livroId}`}>Voltar ao livro</Link>
      </p>
    );
  }

  return (
    <CapituloForm
      livroId={livroId}
      capitulo={capituloId ? capitulo.data : undefined}
    />
  );
}

function CapituloForm({
  livroId,
  capitulo,
}: {
  livroId: string;
  capitulo?: Capitulo;
}) {
  const navigate = useNavigate();
  const salvar = useSalvarCapitulo(livroId, capitulo?.id);
  const excluir = useExcluirCapitulo(livroId);

  const [titulo, setTitulo] = useState(capitulo?.titulo ?? '');
  const [conteudo, setConteudo] = useState(capitulo?.conteudoMarkdown ?? '');

  function aoEnviar(e: FormEvent) {
    e.preventDefault();
    salvar.mutate(
      { titulo: titulo.trim(), conteudoMarkdown: conteudo },
      {
        onSuccess: (salvo) =>
          navigate(`/livros/${livroId}/capitulos/${salvo.id}`),
      },
    );
  }

  function aoExcluir() {
    if (!capitulo) return;
    if (!window.confirm('Excluir este capítulo?')) return;
    excluir.mutate(capitulo.id, {
      onSuccess: () => navigate(`/livros/${livroId}`),
    });
  }

  return (
    <main className="form-pagina">
      <Link to={`/livros/${livroId}`}>← Voltar ao livro</Link>
      <h1>{capitulo ? 'Editar capítulo' : 'Novo capítulo'}</h1>

      <form className="form" onSubmit={aoEnviar}>
        <label>
          Título do capítulo
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </label>

        <div className="editor-grade">
          <label>
            Texto (Markdown)
            <textarea
              value={conteudo}
              onChange={(e) => setConteudo(e.target.value)}
              required
            />
          </label>

          <div>
            <strong>Pré-visualização</strong>
            <div className="editor-previa">
              <h1>{titulo}</h1>
              <ReactMarkdown>{conteudo}</ReactMarkdown>
            </div>
          </div>
        </div>

        {salvar.isError && (
          <p className="form-erro">Não foi possível salvar. Tente novamente.</p>
        )}

        <div className="form-acoes">
          <button type="submit" disabled={salvar.isPending}>
            {salvar.isPending ? 'Salvando...' : 'Salvar capítulo'}
          </button>
          {capitulo && (
            <button type="button" className="perigo" onClick={aoExcluir}>
              Excluir capítulo
            </button>
          )}
        </div>
      </form>
    </main>
  );
}