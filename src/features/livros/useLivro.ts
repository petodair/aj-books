import { useQuery } from '@tanstack/react-query';
import { buscarLivro, listarCapitulos } from '../../api/livros';

export function useLivro(id: string) {
  return useQuery({
    queryKey: ['livros', id],
    queryFn: () => buscarLivro(id),
    enabled: id !== '',
  });
}

export function useCapitulos(livroId: string) {
  return useQuery({
    queryKey: ['livros', livroId, 'capitulos'],
    queryFn: () => listarCapitulos(livroId),
    enabled: livroId !== '',
  });
}