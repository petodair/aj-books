package br.com.ajbooks.aj_book_api.usuario;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;

@Component
public class UsuarioAtual {

    /** Id de quem chama, se for uma autora autenticada; vazio para anônimos e leitores. */
    public Optional<UUID> idDaAutora() {
        Authentication autenticacao = SecurityContextHolder.getContext().getAuthentication();
        if (autenticacao instanceof JwtAuthenticationToken jwt
                && Papel.AUTORA.name().equals(jwt.getToken().getClaimAsString("papel"))) {
            return Optional.of(UUID.fromString(jwt.getToken().getSubject()));
        }
        return Optional.empty();
    }
}