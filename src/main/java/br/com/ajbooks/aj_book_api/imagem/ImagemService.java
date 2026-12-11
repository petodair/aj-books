package br.com.ajbooks.aj_book_api.imagem;

import br.com.ajbooks.aj_book_api.usuario.UsuarioAtual;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ImagemService {

    private final ImagemRepository repository;
    private final UsuarioAtual usuarioAtual;

    @Transactional
    public ImagemResponse salvar(MultipartFile arquivo) {
        UUID autoraId = usuarioAtual.idDaAutora()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN));

        byte[] bytes;
        try {
            bytes = arquivo.getBytes();
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Não foi possível ler o arquivo");
        }

        // Ignora nome e tipo informados pelo cliente: vale o que o conteúdo realmente é
        String tipo = detectarTipo(bytes);
        if (tipo == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Envie uma imagem JPG, PNG ou WebP");
        }

        Imagem imagem = new Imagem();
        imagem.setTipoConteudo(tipo);
        imagem.setDados(bytes);
        imagem.setUsuarioId(autoraId);
        repository.save(imagem);

        return new ImagemResponse("/api/imagens/" + imagem.getId());
    }

    @Transactional(readOnly = true)
    public Imagem buscar(UUID id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Imagem não encontrada"));
    }

    private static String detectarTipo(byte[] b) {
        if (b.length >= 3
                && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
            return "image/jpeg";
        }
        if (b.length >= 8
                && (b[0] & 0xFF) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G'
                && b[4] == 0x0D && b[5] == 0x0A && b[6] == 0x1A && b[7] == 0x0A) {
            return "image/png";
        }
        if (b.length >= 12
                && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') {
            return "image/webp";
        }
        return null;
    }
}