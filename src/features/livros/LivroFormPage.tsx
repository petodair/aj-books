import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Livro, StatusLivro } from '../../types/livro';
import { useExcluirLivro, useSalvarLivro } from './useMutacoes';
import { useLivro } from './useLivro';
import './Formularios.css';

export default function LivroFormPage() {
  const { id } = useParams();
  const livro = useLivro(id ?? '');

  if (id && livro.isLoading) return <p className="form-pagina">Carregando...</p>;
  if (id && livro.isError) {
    return (
      <p className="form-pagina">
        Livro não encontrado. <Link to="/">Voltar à estante</Link>
      </p>
    );
  }

  return <LivroForm livro={id ? livro.data : undefined} />;
}

function LivroForm({ livro }: { livro?: Livro }) {
  const navigate = useNavigate();
  const salvar = useSalvarLivro(livro?.id);
  const excluir = useExcluirLivro();

  const [titulo, setTitulo] = useState(livro?.titulo ?? '');
  const [sinopse, setSinopse] = useState(livro?.sinopse ?? '');
  const [fundoUrl, setFundoUrl] = useState(livro?.fundoUrl ?? '');
  const [capaUrl, setCapaUrl] = useState(livro?.capaUrl ?? '');
  const [publicadoEm, setPublicadoEm] = useState(livro?.publicadoEm ?? '');
  const [status, setStatus] = useState<StatusLivro>(livro?.status ?? 'RASCUNHO');

  function aoEnviar(e: FormEvent) {
    e.preventDefault();
    salvar.mutate(
      {
        titulo: titulo.trim(),
        sinopse: sinopse.trim(),
        capaUrl: capaUrl.trim() || undefined,
        fundoUrl: fundoUrl.trim() || undefined,
        publicadoEm: publicadoEm || undefined,
        status,
      },
      { onSuccess: (salvo) => navigate(`/livros/${salvo.id}`) },
    );
  }

  function aoExcluir() {
    if (!livro) return;
    if (!window.confirm('Excluir este livro e todos os seus capítulos?')) return;
    excluir.mutate(livro.id, { onSuccess: () => navigate('/') });
  }

  return (
    <main className="form-pagina">
      <Link to={livro ? `/livros/${livro.id}` : '/'}>← Voltar</Link>
      <h1>{livro ? 'Editar livro' : 'Novo livro'}</h1>

      <form className="form" onSubmit={aoEnviar}>
        <label>
          Título
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </label>

        <label>
          Sinopse
          <textarea
            value={sinopse}
            onChange={(e) => setSinopse(e.target.value)}
            rows={5}
          />
        </label>

        <label>
          URL da capa (opcional)
          <input
            type="url"
            value={capaUrl}
            onChange={(e) => setCapaUrl(e.target.value)}
          />
        </label>

        <label>
          Imagem de fundo da página (opcional)
          <input
            value={fundoUrl}
            onChange={(e) => setFundoUrl(e.target.value)}
            placeholder="https://... ou /fundos/meu-livro.jpg"
          />
        </label>

        <label>
          Data de publicação (opcional)
          <input
            type="date"
            value={publicadoEm}
            onChange={(e) => setPublicadoEm(e.target.value)}
          />
        </label>

        <label>
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusLivro)}
          >
            <option value="RASCUNHO">Rascunho</option>
            <option value="PUBLICADO">Publicado</option>
          </select>
        </label>

        {salvar.isError && (
          <p className="form-erro">Não foi possível salvar. Tente novamente.</p>
        )}

        <div className="form-acoes">
          <button type="submit" disabled={salvar.isPending}>
            {salvar.isPending ? 'Salvando...' : 'Salvar'}
          </button>
          {livro && (
            <button type="button" className="perigo" onClick={aoExcluir}>
              Excluir livro
            </button>
          )}
        </div>
      </form>
    </main>
  );
}