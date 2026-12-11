package br.com.ajbooks.aj_book_api.capitulo;

import java.util.UUID;

public record CapituloResumoResponse(UUID id, UUID livroId, int ordem, String titulo) {
}
