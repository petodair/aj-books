import * as mammoth from 'mammoth';
import TurndownService from 'turndown';
import type { CapituloInput } from '../../types/livro';

const turndown = new TurndownService({
  headingStyle: 'atx',
  emDelimiter: '*',
  bulletListMarker: '-',
});

// Imagens do .docx viram base64 gigante, então são descartadas por enquanto
turndown.remove('img');

export async function docxParaMarkdown(arquivo: File): Promise<string> {
  const arrayBuffer = await arquivo.arrayBuffer();
  const { value: html } = await mammoth.convertToHtml({ arrayBuffer });
  return turndown.turndown(html);
}

interface Rascunho {
  titulo: string;
  partes: string[];
}

export async function docxParaCapitulos(
  arquivo: File,
): Promise<CapituloInput[]> {
  const arrayBuffer = await arquivo.arrayBuffer();
  const { value: html } = await mammoth.convertToHtml({ arrayBuffer });
  const documento = new DOMParser().parseFromString(html, 'text/html');

  const rascunhos: Rascunho[] = [];
  let atual: Rascunho | null = null;

  for (const no of Array.from(documento.body.children)) {
    if (no.tagName === 'H1') {
      // Cada "Título 1" abre um capítulo novo
      atual = { titulo: no.textContent?.trim() || 'Sem título', partes: [] };
      rascunhos.push(atual);
    } else if (atual) {
      atual.partes.push(no.outerHTML);
    } else if (no.textContent?.trim()) {
      // Texto que aparece antes do primeiro título
      atual = { titulo: 'Início', partes: [no.outerHTML] };
      rascunhos.push(atual);
    }
  }

  return rascunhos.map((r) => ({
    titulo: r.titulo,
    conteudoMarkdown: turndown.turndown(r.partes.join('')),
  }));
}