package br.com.ajbooks.aj_book_api.capitulo;

import br.com.ajbooks.aj_book_api.livro.Livro;
import br.com.ajbooks.aj_book_api.livro.LivroService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CapituloService {

    private final CapituloRepository repository;
    private final LivroService livroService;

    @Transactional(readOnly = true)
    public List<CapituloResumoResponse> listar(UUID livroId) {
        livroService.buscarEntidade(livroId); // 404 se o livro não existir
        return repository.listarResumos(livroId);
    }

    @Transactional(readOnly = true)
    public CapituloResponse obter(UUID id) {
        return CapituloResponse.de(buscarEntidade(id));
    }

    @Transactional
    public CapituloResponse criar(UUID livroId, CapituloRequest request) {
        Livro livro = livroService.buscarEntidade(livroId);

        Capitulo capitulo = new Capitulo();
        capitulo.setLivro(livro);
        capitulo.setOrdem(repository.maiorOrdem(livroId) + 1);
        capitulo.setTitulo(request.titulo().trim());
        capitulo.setConteudoMarkdown(request.conteudoMarkdown());
        return CapituloResponse.de(repository.save(capitulo));
    }

    @Transactional
    public CapituloResponse atualizar(UUID id, CapituloRequest request) {
        Capitulo capitulo = buscarEntidade(id);
        capitulo.setTitulo(request.titulo().trim());
        capitulo.setConteudoMarkdown(request.conteudoMarkdown());
        return CapituloResponse.de(capitulo);
    }

    @Transactional
    public void excluir(UUID id) {
        repository.delete(buscarEntidade(id));
    }

    private Capitulo buscarEntidade(UUID id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Capítulo não encontrado"));
    }
}
