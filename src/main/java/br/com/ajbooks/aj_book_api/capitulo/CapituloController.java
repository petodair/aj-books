package br.com.ajbooks.aj_book_api.capitulo;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CapituloController {

    private final CapituloService service;

    @GetMapping("/livros/{livroId}/capitulos")
    public List<CapituloResumoResponse> listar(@PathVariable UUID livroId) {
        return service.listar(livroId);
    }

    @PostMapping("/livros/{livroId}/capitulos")
    @ResponseStatus(HttpStatus.CREATED)
    public CapituloResponse criar(@PathVariable UUID livroId,
                                  @Valid @RequestBody CapituloRequest request) {
        return service.criar(livroId, request);
    }

    @GetMapping("/capitulos/{id}")
    public CapituloResponse obter(@PathVariable UUID id) {
        return service.obter(id);
    }

    @PutMapping("/capitulos/{id}")
    public CapituloResponse atualizar(@PathVariable UUID id,
                                      @Valid @RequestBody CapituloRequest request) {
        return service.atualizar(id, request);
    }

    @DeleteMapping("/capitulos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable UUID id) {
        service.excluir(id);
    }
}
