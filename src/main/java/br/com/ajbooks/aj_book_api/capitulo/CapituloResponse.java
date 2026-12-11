package br.com.ajbooks.aj_book_api.capitulo;

import java.util.UUID;

public record CapituloResponse(
        UUID id,
        UUID livroId,
        int ordem,
        String titulo,
        String conteudoMarkdown) {

    public static CapituloResponse de(Capitulo capitulo) {
        return new CapituloResponse(
                capitulo.getId(),
                capitulo.getLivro().getId(),
                capitulo.getOrdem(),
                capitulo.getTitulo(),
                capitulo.getConteudoMarkdown());
    }
}