import type { Capitulo, Livro } from '../types/livro';

export const livros: Livro[] = [
  {
    id: '1',
    titulo: 'Livro de Exemplo 1',
    sinopse: 'Uma sinopse de teste para o primeiro livro.',
    publicadoEm: '2024-05-10',
    status: 'PUBLICADO',
  },
  {
    id: '2',
    titulo: 'Livro de Exemplo 2',
    sinopse: 'Uma sinopse de teste para o segundo livro.',
    status: 'RASCUNHO',
  },
];

export const capitulos: Capitulo[] = [
  {
    id: '1-1',
    livroId: '1',
    ordem: 1,
    titulo: 'Capítulo 1',
    conteudoMarkdown: '# Capítulo 1\n\nTexto de **exemplo** do primeiro capítulo.',
  },
  {
    id: '1-2',
    livroId: '1',
    ordem: 2,
    titulo: 'Capítulo 2',
    conteudoMarkdown: '# Capítulo 2\n\nTexto de exemplo do segundo capítulo.',
  },
];