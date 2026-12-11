import { carregarSessao } from '../auth/sessao';

export const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';
export const EVENTO_SESSAO_EXPIRADA = 'aj-books:sessao-expirada';

export class ErroHttp extends Error {
  status: number;

  constructor(status: number, mensagem: string) {
    super(mensagem);
    this.status = status;
  }
}

async function requisicao<T>(
  metodo: 'GET' | 'POST' | 'PUT' | 'DELETE',
  caminho: string,
  corpo?: unknown,
): Promise<T> {
  const cabecalhos: Record<string, string> = {};
  if (corpo !== undefined) cabecalhos['Content-Type'] = 'application/json';

  const sessao = carregarSessao();
  if (sessao) cabecalhos['Authorization'] = `Bearer ${sessao.token}`;

  const resposta = await fetch(`${BASE_URL}${caminho}`, {
    method: metodo,
    headers: cabecalhos,
    body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
  });

  // Tinha sessão e o servidor recusou o token: ele venceu ou é inválido
  if (resposta.status === 401 && sessao) {
    window.dispatchEvent(new Event(EVENTO_SESSAO_EXPIRADA));
  }
  if (!resposta.ok) {
    throw new ErroHttp(resposta.status, `Erro ${resposta.status} ao acessar ${caminho}`);
  }
  return resposta.status === 204 ? (undefined as T) : resposta.json();
}

export function buscarJson<T>(caminho: string): Promise<T> {
  return requisicao<T>('GET', caminho);
}

export function enviarJson<T>(
  metodo: 'POST' | 'PUT' | 'DELETE',
  caminho: string,
  corpo?: unknown,
): Promise<T> {
  return requisicao<T>(metodo, caminho, corpo);
}