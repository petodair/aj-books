import { createContext, useContext } from 'react';
import type { Sessao } from '../types/auth';

export interface AuthContextoValor {
  sessao: Sessao | null;
  ehAutora: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  sair: () => void;
}

export const AuthContexto = createContext<AuthContextoValor | null>(null);

export function useAuth(): AuthContextoValor {
  const valor = useContext(AuthContexto);
  if (!valor) throw new Error('useAuth precisa estar dentro de <AuthProvider>');
  return valor;
}