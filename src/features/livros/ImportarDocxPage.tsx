import { useState, type ChangeEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { CapituloInput } from '../../types/livro';
import { docxParaCapitulo } from './docxParaMarkdown';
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

  async function aoEscolherArquivos(e: ChangeEvent<HTMLInputElement>) {
    // Ordem numérica natural pelo nome: "Cap 2" vem antes de "Cap 10"
    const arquivos = Array.from(e.target.files ?? []).sort((a, b) =>
      a.name.localeCompare(b.name, 'pt-BR', { numeric: true }),
    );
    e.target.value = '';
    if (arquivos.length === 0) return;

    setLendo(true);
    setErro('');
    setCapitulos([]);

    const lidos: CapituloInput[] = [];
    const falhas: string[] = [];
    for (const arquivo of arquivos) {
      try {
        lidos.push(await docxParaCapitulo(arquivo));
      } catch {
        falhas.push(arquivo.name);
      }
    }

    setCapitulos(lidos);
    if (falhas.length > 0) {
      setErro(`Não foi possível ler: ${falhas.join(', ')}`);
    }
    setLendo(false);
  }

  function mudarTitulo(indice: number, titulo: string) {
    setCapitulos((atuais) =>
      atuais.map((c, i) => (i === indice ? { ...c, titulo } : c)),
    );
  }

  function remover(indice: number) {
    setCapitulos((atuais) => atuais.filter((_, i) => i !== indice));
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
      <h1>Importar capítulos de arquivos Word</h1>
      <p>
        Cada arquivo <strong>.docx</strong> vira um capítulo, na ordem do nome
        do arquivo.
      </p>

      {totalExistentes > 0 && (
        <p className="form-erro">
          Este livro já tem {totalExistentes} capítulo(s). Os importados serão
          adicionados depois deles, e não substituem nada.
        </p>
      )}

      <div className="form">
        <label>
          Arquivos .docx (pode selecionar vários)
          <input
            type="file"
            multiple
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={aoEscolherArquivos}
            disabled={lendo || importar.isPending}
          />
        </label>

        {lendo && <p>Lendo arquivos...</p>}
        {erro && <p className="form-erro">{erro}</p>}

        {capitulos.length > 0 && (
          <>
            <h2>{capitulos.length} capítulo(s) para importar</h2>
            <ol className="import-lista">
              {capitulos.map((c, i) => (
                <li key={i}>
                  <input
                    value={c.titulo}
                    onChange={(e) => mudarTitulo(i, e.target.value)}
                    aria-label={`Título do capítulo ${i + 1}`}
                  />{' '}
                  <small>({contarPalavras(c.conteudoMarkdown)} palavras)</small>{' '}
                  <button type="button" onClick={() => remover(i)}>
                    remover
                  </button>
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