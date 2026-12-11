import type { Capitulo, Livro } from '../types/livro';

export const livros: Livro[] = [
  {
    id: '1',
    titulo: 'Keiko Universe',
    sinopse: 'Direto do universo dos guerreiros Z, surge Keiko, uma meio Saiyajin, meio Hakaishin e meio Kaioshin como a mais nova guerreira.',
    fundoUrl: '/fundos/keiko.jpg',
    publicadoEm: '2024-05-10',
    status: 'PUBLICADO',
  },
  {
    id: '2',
    titulo: 'Geshin Impact Universe',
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
    conteudoMarkdown: 'Texto de **exemplo** do primeiro capítulo.',
  },
  {
    id: '1-2',
    livroId: '1',
    ordem: 2,
    titulo: 'Capítulo 2',
    conteudoMarkdown: 'Texto de exemplo do segundo capítulo.',
  },
];