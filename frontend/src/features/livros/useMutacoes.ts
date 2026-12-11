import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  atualizarCapitulo,
  atualizarLivro,
  criarCapitulo,
  criarLivro,
  excluirCapitulo,
  excluirLivro,
} from '../../api/livros';
import type { CapituloInput, LivroInput } from '../../types/livro';

export function useSalvarLivro(id?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dados: LivroInput) =>
      id ? atualizarLivro(id, dados) : criarLivro(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['livros'] }),
  });
}

export function useExcluirLivro() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: excluirLivro,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['livros'] }),
  });
}

export function useSalvarCapitulo(livroId: string, capituloId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dados: CapituloInput) =>
      capituloId
        ? atualizarCapitulo(capituloId, dados)
        : criarCapitulo(livroId, dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['livros', livroId, 'capitulos'] });
      queryClient.invalidateQueries({ queryKey: ['capitulos'] });
    },
  });
}

export function useExcluirCapitulo(livroId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: excluirCapitulo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['livros', livroId, 'capitulos'] });
      queryClient.invalidateQueries({ queryKey: ['capitulos'] });
    },
  });
}

export function useImportarCapitulos(livroId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (capitulos: CapituloInput[]) => {
      for (const capitulo of capitulos) {
        // Um por vez, para manter a ordem dos capítulos
        await criarCapitulo(livroId, capitulo);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['livros', livroId, 'capitulos'] });
      queryClient.invalidateQueries({ queryKey: ['capitulos'] });
    },
  });
}