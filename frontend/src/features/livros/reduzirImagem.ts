/**
 * Redimensiona a imagem (sem passar de ladoMaximo) e a converte em JPEG.
 * Reencodar pelo canvas também descarta os metadados da foto (EXIF, GPS).
 */
export async function reduzirImagem(arquivo: File, ladoMaximo: number): Promise<Blob> {
  const bitmap = await createImageBitmap(arquivo, { imageOrientation: 'from-image' });
  const escala = Math.min(1, ladoMaximo / Math.max(bitmap.width, bitmap.height));
  const largura = Math.round(bitmap.width * escala);
  const altura = Math.round(bitmap.height * escala);

  const canvas = document.createElement('canvas');
  canvas.width = largura;
  canvas.height = altura;

  const contexto = canvas.getContext('2d');
  if (!contexto) throw new Error('Canvas indisponível');

  // PNG com transparência ficaria preto no JPEG: pinta de branco antes
  contexto.fillStyle = '#ffffff';
  contexto.fillRect(0, 0, largura, altura);
  contexto.drawImage(bitmap, 0, 0, largura, altura);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Falha ao converter a imagem'))),
      'image/jpeg',
      0.85,
    );
  });
}