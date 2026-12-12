import { useEffect, useState } from 'react';

export type TemaLeitor = 'claro' | 'sepia' | 'escuro';

interface Preferencias {
  tamanhoFonte: number;
  tema: TemaLeitor;
}

const CHAVE = 'aj-books:preferencias-leitor';
const PADRAO: Preferencias = { tamanhoFonte: 18, tema: 'escuro' };
const FONTE_MIN = 14;
const FONTE_MAX = 28;

function carregar(): Preferencias {
  try {
    const salvo = localStorage.getItem(CHAVE);
    return salvo ? { ...PADRAO, ...JSON.parse(salvo) } : PADRAO;
  } catch {
    return PADRAO;
  }
}

export function usePreferenciasLeitor() {
  const [preferencias, setPreferencias] = useState<Preferencias>(carregar);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(preferencias));
    } catch {
      // sem permissão de armazenamento: segue sem persistir
    }
  }, [preferencias]);

  const aumentarFonte = () =>
    setPreferencias((p) => ({
      ...p,
      tamanhoFonte: Math.min(p.tamanhoFonte + 2, FONTE_MAX),
    }));

  const diminuirFonte = () =>
    setPreferencias((p) => ({
      ...p,
      tamanhoFonte: Math.max(p.tamanhoFonte - 2, FONTE_MIN),
    }));

  const mudarTema = (tema: TemaLeitor) =>
    setPreferencias((p) => ({ ...p, tema }));

  return { preferencias, aumentarFonte, diminuirFonte, mudarTema };
}
