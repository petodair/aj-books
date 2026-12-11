package br.com.ajbooks.aj_book_api.auth;

import br.com.ajbooks.aj_book_api.livro.LivroRepository;
import br.com.ajbooks.aj_book_api.usuario.Papel;
import br.com.ajbooks.aj_book_api.usuario.Usuario;
import br.com.ajbooks.aj_book_api.usuario.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class AutoraInicial implements ApplicationRunner {

    private final UsuarioRepository usuarios;
    private final LivroRepository livros;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.autora.nome}")
    private String nome;

    @Value("${app.autora.email}")
    private String email;

    @Value("${app.autora.senha:}")
    private String senha;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        Usuario autora = usuarios.findByEmailIgnoreCase(email.trim()).orElseGet(() -> {
            if (senha.isBlank()) {
                throw new IllegalStateException(
                        "Defina app.autora.senha para criar a conta da autora pela primeira vez");
            }

            Usuario nova = new Usuario();
            nova.setNome(nome);
            nova.setEmail(email.trim().toLowerCase());
            nova.setSenhaHash(passwordEncoder.encode(senha));
            nova.setPapel(Papel.AUTORA);
            return usuarios.saveAndFlush(nova);   // <- era save(...)
        });

        // Livros criados antes de existir login passam a pertencer a ela
        livros.atribuirOrfaos(autora.getId());
    }
}