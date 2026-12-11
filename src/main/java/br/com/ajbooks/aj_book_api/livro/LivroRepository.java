package br.com.ajbooks.aj_book_api.livro;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface LivroRepository extends JpaRepository<Livro, UUID> {

    List<Livro> findAllByUsuarioIdOrderByTituloAsc(UUID usuarioId);

    List<Livro> findAllByStatusOrderByTituloAsc(StatusLivro status);

    @Modifying
    @Query("update Livro l set l.usuarioId = :usuarioId where l.usuarioId is null")
    int atribuirOrfaos(@Param("usuarioId") UUID usuarioId);
}