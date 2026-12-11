export type Papel = 'AUTORA' | 'LEITOR';

export interface Sessao {
  token: string;
  nome: string;
  papel: Papel;
}