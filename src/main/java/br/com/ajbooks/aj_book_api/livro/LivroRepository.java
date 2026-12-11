package br.com.ajbooks.aj_book_api.livro;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface LivroRepository extends JpaRepository<Livro, UUID> {

    List<Livro> findAllByOrderByTituloAsc();
}
