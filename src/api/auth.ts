import type { Sessao } from '../types/auth';
import { enviarJson } from './http';

export function entrar(email: string, senha: string): Promise<Sessao> {
  return enviarJson<Sessao>('POST', '/auth/login', { email, senha });
}

export function trocarSenha(senhaAtual: string, novaSenha: string): Promise<void> {
  return enviarJson<void>('PUT', '/auth/senha', { senhaAtual, novaSenha });
}