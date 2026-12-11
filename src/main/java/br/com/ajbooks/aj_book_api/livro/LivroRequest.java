package br.com.ajbooks.aj_book_api.livro;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record LivroRequest(
        @NotBlank @Size(max = 255) String titulo,
        String sinopse,
        @Size(max = 1000) String capaUrl,
        @Size(max = 1000) String fundoUrl,
        LocalDate publicadoEm,
        @NotNull StatusLivro status) {
}