package br.com.ajbooks.aj_book_api.livro;

import br.com.ajbooks.aj_book_api.usuario.UsuarioAtual;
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
    private final UsuarioAtual usuarioAtual;

    @Transactional(readOnly = true)
    public List<LivroResponse> listar() {
        // A autora vê todos os seus livros; os demais, só os publicados
        List<Livro> livros = usuarioAtual.idDaAutora()
                .map(repository::findAllByUsuarioIdOrderByTituloAsc)
                .orElseGet(() -> repository.findAllByStatusOrderByTituloAsc(StatusLivro.PUBLICADO));
        return livros.stream().map(LivroResponse::de).toList();
    }

    @Transactional(readOnly = true)
    public LivroResponse obter(UUID id) {
        return LivroResponse.de(buscarVisivel(id));
    }

    @Transactional
    public LivroResponse criar(LivroRequest request) {
        Livro livro = new Livro();
        livro.setUsuarioId(usuarioAtual.idDaAutora().orElseThrow(
                () -> new ResponseStatusException(HttpStatus.FORBIDDEN)));
        aplicar(livro, request);
        return LivroResponse.de(repository.save(livro));
    }

    @Transactional
    public LivroResponse atualizar(UUID id, LivroRequest request) {
        Livro livro = buscarDaAutora(id);
        aplicar(livro, request);
        return LivroResponse.de(livro);
    }

    @Transactional
    public void excluir(UUID id) {
        repository.delete(buscarDaAutora(id));
    }

    /** Leitura: publicado é público; rascunho só para a dona. Caso contrário, 404. */
    public Livro buscarVisivel(UUID id) {
        Livro livro = buscar(id);
        garantirVisivel(livro);
        return livro;
    }

    /** Escrita: só a dona do livro. Caso contrário, 404. */
    public Livro buscarDaAutora(UUID id) {
        Livro livro = buscar(id);
        garantirDaAutora(livro);
        return livro;
    }

    public void garantirVisivel(Livro livro) {
        if (livro.getStatus() != StatusLivro.PUBLICADO && !ehDona(livro)) {
            throw naoEncontrado();
        }
    }

    public void garantirDaAutora(Livro livro) {
        if (!ehDona(livro)) {
            throw naoEncontrado();
        }
    }

    public Livro buscar(UUID id) {
        return repository.findById(id).orElseThrow(this::naoEncontrado);
    }

    private boolean ehDona(Livro livro) {
        return usuarioAtual.idDaAutora()
                .filter(id -> id.equals(livro.getUsuarioId()))
                .isPresent();
    }

    private ResponseStatusException naoEncontrado() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "Livro não encontrado");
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