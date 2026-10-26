import type { Livro } from '../types/livro';

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

export async function listarLivros(): Promise<Livro[]> {
  const resposta = await fetch(`${BASE_URL}/livros`);
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os livros.');
  }
  return resposta.json();
}