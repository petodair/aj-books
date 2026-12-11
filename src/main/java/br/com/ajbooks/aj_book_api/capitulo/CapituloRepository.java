package br.com.ajbooks.aj_book_api.capitulo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface CapituloRepository extends JpaRepository<Capitulo, UUID> {

    // Não carrega o texto dos capítulos, só o necessário para o índice
    @Query("""
            select new br.com.ajbooks.capitulo.CapituloResumoResponse(
                c.id, c.livro.id, c.ordem, c.titulo)
            from Capitulo c
            where c.livro.id = :livroId
            order by c.ordem
            """)
    List<CapituloResumoResponse> listarResumos(@Param("livroId") UUID livroId);

    @Query("select coalesce(max(c.ordem), 0) from Capitulo c where c.livro.id = :livroId")
    int maiorOrdem(@Param("livroId") UUID livroId);
}