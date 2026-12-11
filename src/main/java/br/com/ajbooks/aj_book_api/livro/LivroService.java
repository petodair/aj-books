package br.com.ajbooks.aj_book_api.livro;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LivroService {

    private final LivroRepository repository;

    @Transactional(readOnly = true)
    public List<LivroResponse> listar() {
        return repository.findAllByOrderByTituloAsc().stream()
                .map(LivroResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public LivroResponse obter(UUID id) {
        return LivroResponse.de(buscarEntidade(id));
    }

    @Transactional
    public LivroResponse criar(LivroRequest request) {
        Livro livro = new Livro();
        aplicar(livro, request);
        return LivroResponse.de(repository.save(livro));
    }

    @Transactional
    public LivroResponse atualizar(UUID id, LivroRequest request) {
        Livro livro = buscarEntidade(id);
        aplicar(livro, request);
        return LivroResponse.de(livro);
    }

    @Transactional
    public void excluir(UUID id) {
        repository.delete(buscarEntidade(id));
    }

    // Usado também pelo CapituloService
    public Livro buscarEntidade(UUID id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Livro não encontrado"));
    }

    private void aplicar(Livro livro, LivroRequest request) {
        livro.setTitulo(request.titulo().trim());
        livro.setSinopse(request.sinopse());
        livro.setCapaUrl(request.capaUrl());
        livro.setFundoUrl(request.fundoUrl());
        livro.setPublicadoEm(request.publicadoEm());
        livro.setStatus(request.status());
    }
}
