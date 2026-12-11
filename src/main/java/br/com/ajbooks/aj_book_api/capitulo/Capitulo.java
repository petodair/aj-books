package br.com.ajbooks.aj_book_api.capitulo;

import br.com.ajbooks.aj_book_api.livro.Livro;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Table(name = "capitulo")
@Getter
@Setter
@NoArgsConstructor
public class Capitulo {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "livro_id")
    private Livro livro;

    @Column(nullable = false)
    private int ordem;

    @Column(nullable = false)
    private String titulo;

    @Column(name = "conteudo_markdown", nullable = false, columnDefinition = "text")
    private String conteudoMarkdown;
}
