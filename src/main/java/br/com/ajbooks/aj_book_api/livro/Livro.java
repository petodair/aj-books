package br.com.ajbooks.aj_book_api.livro;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "livro")
@Getter
@Setter
@NoArgsConstructor
public class Livro {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String titulo;

    @Column(columnDefinition = "text")
    private String sinopse;

    @Column(length = 1000)
    private String capaUrl;

    @Column(length = 1000)
    private String fundoUrl;

    private LocalDate publicadoEm;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatusLivro status;

    @Column(name = "usuario_id", nullable = false, updatable = false)
    private UUID usuarioId;
}