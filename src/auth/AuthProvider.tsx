import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { entrar as entrarNaApi } from '../api/auth';
import { EVENTO_SESSAO_EXPIRADA } from '../api/http';
import type { Sessao } from '../types/auth';
import { AuthContexto } from './contexto';
import { carregarSessao, limparSessao, salvarSessao } from './sessao';

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [sessao, setSessao] = useState<Sessao | null>(carregarSessao);

  const sair = useCallback(() => {
    limparSessao();
    setSessao(null);
    // Descarta rascunhos e o que só a autora via, e rebusca o que está na tela
    queryClient.resetQueries();
  }, [queryClient]);

  const entrar = useCallback(
    async (email: string, senha: string) => {
      const nova = await entrarNaApi(email, senha);
      salvarSessao(nova);
      setSessao(nova);
      queryClient.invalidateQueries();
    },
    [queryClient],
  );

  // O cliente HTTP avisa quando o servidor recusa o token
  useEffect(() => {
    window.addEventListener(EVENTO_SESSAO_EXPIRADA, sair);
    return () => window.removeEventListener(EVENTO_SESSAO_EXPIRADA, sair);
  }, [sair]);

  const valor = useMemo(
    () => ({ sessao, ehAutora: sessao?.papel === 'AUTORA', entrar, sair }),
    [sessao, entrar, sair],
  );

  return <AuthContexto.Provider value={valor}>{children}</AuthContexto.Provider>;
}