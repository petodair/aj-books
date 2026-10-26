import { useQuery } from '@tanstack/react-query';
import { listarLivros } from '../../api/livros';

export function useLivros() {
  return useQuery({
    queryKey: ['livros'],
    queryFn: listarLivros,
  });
}