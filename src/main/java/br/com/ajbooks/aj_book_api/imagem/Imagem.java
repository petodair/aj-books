package br.com.ajbooks.aj_book_api.imagem;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "imagem")
@Getter
@Setter
@NoArgsConstructor
public class Imagem {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 50)
    private String tipoConteudo;

    // byte[] simples vira bytea no PostgreSQL (evite @Lob, que usaria "oid")
    @Column(nullable = false)
    private byte[] dados;

    @Column(nullable = false, updatable = false)
    private UUID usuarioId;

    @Column(nullable = false, updatable = false)
    private Instant criadoEm = Instant.now();
}