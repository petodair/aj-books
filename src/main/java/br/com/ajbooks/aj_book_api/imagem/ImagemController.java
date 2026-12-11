package br.com.ajbooks.aj_book_api.imagem;

import lombok.RequiredArgsConstructor;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.Duration;
import java.util.UUID;

@RestController
@RequestMapping("/api/imagens")
@RequiredArgsConstructor
public class ImagemController {

    private final ImagemService service;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ImagemResponse enviar(@RequestParam("arquivo") MultipartFile arquivo) {
        return service.salvar(arquivo);
    }

    @GetMapping("/{id}")
    public ResponseEntity<byte[]> obter(@PathVariable UUID id) {
        Imagem imagem = service.buscar(id);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(imagem.getTipoConteudo()))
                // Uma imagem nunca muda (trocar a capa gera outro id), então o cache pode ser longo
                .cacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic().immutable())
                .body(imagem.getDados());
    }
}