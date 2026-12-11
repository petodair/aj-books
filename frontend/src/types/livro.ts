export type StatusLivro = 'RASCUNHO' | 'PUBLICADO';

export interface Livro {
  id: string;
  titulo: string;
  sinopse: string;
  capaUrl?: string;
  publicadoEm?: string; // data ISO, ex: "2024-05-10"
  fundoUrl?: string;
  status: StatusLivro;
}

export interface Capitulo {
  id: string;
  livroId: string;
  ordem: number;
  titulo: string;
  conteudoMarkdown: string;
}

export type LivroInput = Omit<Livro, 'id'>;

export type CapituloResumo = Omit<Capitulo, 'conteudoMarkdown'>;

export interface CapituloInput {
  titulo: string;
  conteudoMarkdown: string;
}