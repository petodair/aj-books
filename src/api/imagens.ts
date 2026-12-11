import { enviarFormulario } from './http';

export interface ImagemEnviada {
  url: string;
}

export function enviarImagem(arquivo: Blob, nome: string): Promise<ImagemEnviada> {
  const formulario = new FormData();
  formulario.append('arquivo', arquivo, nome);
  return enviarFormulario<ImagemEnviada>('/imagens', formulario);
}