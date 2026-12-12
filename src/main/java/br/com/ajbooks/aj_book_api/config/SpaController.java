package br.com.ajbooks.aj_book_api.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {

    // Rotas do React Router: o servidor devolve o index.html e o front decide o que mostrar
    @GetMapping({
            "/entrar",
            "/conta/{*resto}",
            "/livros/{*resto}"
    })
    public String spa() {
        return "forward:/index.html";
    }
}