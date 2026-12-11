package br.com.ajbooks.aj_book_api.capitulo;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CapituloRequest(
        @NotBlank @Size(max = 255) String titulo,
        @NotNull String conteudoMarkdown) {
}