import { useState, type ChangeEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { CapituloInput } from '../../types/livro';
import { docxParaCapitulos } from './docxParaMarkdown';
import { useCapitulos } from './useLivro';
import { useImportarCapitulos } from './useMutacoes';
import './Formularios.css';

function contarPalavras(texto: string) {
  return texto.split(/\s+/).filter(Boolean).length;
}

export default function ImportarDocxPage() {
  const { livroId = '' } = useParams();
  const navigate = useNavigate();
  const existentes = useCapitulos(livroId);
  const importar = useImportarCapitulos(livroId);

  const [capitulos, setCapitulos] = useState<CapituloInput[]>([]);
  const [lendo, setLendo] = useState(false);
  const [erro, setErro] = useState('');

  async function aoEscolherArquivo(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = '';
    if (!arquivo) return;

    setLendo(true);
    setErro('');
    setCapitulos([]);
    try {
      const resultado = await docxParaCapitulos(arquivo);
      if (resultado.length === 0) {
        setErro(
          'Nenhum capítulo encontrado. Os títulos dos capítulos precisam usar o estilo "Título 1" no Word.',
        );
      }
      setCapitulos(resultado);
    } catch {
      setErro('Não foi possível ler o arquivo. Confira se é um .docx válido.');
    } finally {
      setLendo(false);
    }
  }

  function aoImportar() {
    importar.mutate(capitulos, {
      onSuccess: () => navigate(`/livros/${livroId}`),
    });
  }

  const totalExistentes = existentes.data?.length ?? 0;

  return (
    <main className="form-pagina">
      <Link to={`/livros/${livroId}`}>← Voltar ao livro</Link>
      <h1>Importar livro de um arquivo Word</h1>
      <p>
        Cada parágrafo com o estilo <strong>Título 1</strong> vira um capítulo.
      </p>

      {totalExistentes > 0 && (
        <p className="form-erro">
          Este livro já tem {totalExistentes} capítulo(s). Os importados serão
          adicionados depois deles, e não substituem nada.
        </p>
      )}

      <div className="form">
        <label>
          Arquivo .docx
          <input
            type="file"
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={aoEscolherArquivo}
            disabled={lendo || importar.isPending}
          />
        </label>

        {lendo && <p>Lendo arquivo...</p>}
        {erro && <p className="form-erro">{erro}</p>}

        {capitulos.length > 0 && (
          <>
            <h2>{capitulos.length} capítulo(s) encontrado(s)</h2>
            <ol className="import-lista">
              {capitulos.map((c, i) => (
                <li key={i}>
                  {c.titulo}{' '}
                  <small>({contarPalavras(c.conteudoMarkdown)} palavras)</small>
                </li>
              ))}
            </ol>

            {importar.isError && (
              <p className="form-erro">
                Falha ao importar. Alguns capítulos podem já ter sido criados:
                confira a lista do livro antes de tentar de novo.
              </p>
            )}

            <div className="form-acoes">
              <button onClick={aoImportar} disabled={importar.isPending}>
                {importar.isPending
                  ? 'Importando...'
                  : `Importar ${capitulos.length} capítulo(s)`}
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}