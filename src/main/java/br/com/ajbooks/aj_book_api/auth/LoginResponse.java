package br.com.ajbooks.aj_book_api.auth;

import br.com.ajbooks.aj_book_api.usuario.Papel;

public record LoginResponse(String token, String nome, Papel papel) {
}