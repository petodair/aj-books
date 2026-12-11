import type { Capitulo, CapituloInput, CapituloResumo, Livro, LivroInput, } from '../types/livro';

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

async function buscarJson<T>(caminho: string): Promise<T> {
  const resposta = await fetch(`${BASE_URL}${caminho}`);
  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao acessar ${caminho}`);
  }
  return resposta.json();
}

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

async function enviarJson<T>(
  metodo: 'POST' | 'PUT' | 'DELETE',
  caminho: string,
  corpo?: unknown,
): Promise<T> {
  const resposta = await fetch(`${BASE_URL}${caminho}`, {
    method: metodo,
    headers: corpo !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
  });
  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao enviar ${caminho}`);
  }
  return resposta.status === 204 ? (undefined as T) : resposta.json();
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