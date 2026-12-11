import type {
  Capitulo,
  CapituloInput,
  CapituloResumo,
  Livro,
  LivroInput,
} from '../types/livro';
import { buscarJson, enviarJson } from './http';

export function listarLivros(): Promise<Livro[]> {
  return buscarJson<Livro[]>('/livros');
}

export function buscarLivro(id: string): Promise<Livro> {
  return buscarJson<Livro>(`/livros/${id}`);
}

export function listarCapitulos(livroId: string): Promise<CapituloResumo[]> {
  return buscarJson<CapituloResumo[]>(`/livros/${livroId}/capitulos`);
}

export function buscarCapitulo(id: string): Promise<Capitulo> {
  return buscarJson<Capitulo>(`/capitulos/${id}`);
}

export const criarLivro = (dados: LivroInput) =>
  enviarJson<Livro>('POST', '/livros', dados);

export const atualizarLivro = (id: string, dados: LivroInput) =>
  enviarJson<Livro>('PUT', `/livros/${id}`, dados);

export const excluirLivro = (id: string) =>
  enviarJson<void>('DELETE', `/livros/${id}`);

export const criarCapitulo = (livroId: string, dados: CapituloInput) =>
  enviarJson<Capitulo>('POST', `/livros/${livroId}/capitulos`, dados);

export const atualizarCapitulo = (id: string, dados: CapituloInput) =>
  enviarJson<Capitulo>('PUT', `/capitulos/${id}`, dados);

export const excluirCapitulo = (id: string) =>
  enviarJson<void>('DELETE', `/capitulos/${id}`);