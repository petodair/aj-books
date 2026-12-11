import { useState, type ChangeEvent } from 'react';
import { ErroHttp } from '../../api/http';
import { enviarImagem } from '../../api/imagens';
import { reduzirImagem } from './reduzirImagem';

interface Props {
  rotulo: string;
  valor: string;
  onChange: (url: string) => void;
  ladoMaximo: number;
}

export default function CampoImagem({ rotulo, valor, onChange, ladoMaximo }: Props) {
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  async function aoEscolher(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = '';
    if (!arquivo) return;

    if (!arquivo.type.startsWith('image/')) {
      setErro('Escolha um arquivo de imagem (JPG, PNG ou WebP).');
      return;
    }

    setEnviando(true);
    setErro('');
    try {
      const reduzida = await reduzirImagem(arquivo, ladoMaximo);
      const { url } = await enviarImagem(reduzida, 'imagem.jpg');
      onChange(url);
    } catch (falha) {
      setErro(
        falha instanceof ErroHttp && falha.status === 413
          ? 'A imagem é grande demais.'
          : 'Não foi possível enviar a imagem. Tente novamente.',
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="campo-imagem">
      <strong>{rotulo}</strong>

      {valor && <img src={valor} alt="" className="campo-imagem-previa" />}

      <div className="form-acoes">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-label={rotulo}
          onChange={aoEscolher}
          disabled={enviando}
        />
        {valor && (
          <button type="button" onClick={() => onChange('')}>
            Remover
          </button>
        )}
      </div>

      {enviando && <p>Enviando imagem...</p>}
      {erro && <p className="form-erro">{erro}</p>}
    </div>
  );
}