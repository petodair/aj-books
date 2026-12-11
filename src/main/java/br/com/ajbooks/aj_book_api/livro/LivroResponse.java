package br.com.ajbooks.aj_book_api.livro;

import java.time.LocalDate;
import java.util.UUID;

public record LivroResponse(
        UUID id,
        String titulo,
        String sinopse,
        String capaUrl,
        String fundoUrl,
        LocalDate publicadoEm,
        StatusLivro status) {

    public static LivroResponse de(Livro livro) {
        return new LivroResponse(
                livro.getId(),
                livro.getTitulo(),
                livro.getSinopse(),
                livro.getCapaUrl(),
                livro.getFundoUrl(),
                livro.getPublicadoEm(),
                livro.getStatus());
    }
}
