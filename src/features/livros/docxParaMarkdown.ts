import * as mammoth from 'mammoth';
import TurndownService from 'turndown';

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