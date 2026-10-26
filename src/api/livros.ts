import type { Capitulo, Livro } from '../types/livro';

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

export function listarCapitulos(livroId: string): Promise<Capitulo[]> {
  return buscarJson<Capitulo[]>(`/livros/${livroId}/capitulos`);
}

export function buscarCapitulo(id: string): Promise<Capitulo> {
  return buscarJson<Capitulo>(`/capitulos/${id}`);
}