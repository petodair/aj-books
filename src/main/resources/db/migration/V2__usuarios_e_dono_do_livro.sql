CREATE TABLE usuario (
                         id         UUID PRIMARY KEY,
                         nome       VARCHAR(255) NOT NULL,
                         email      VARCHAR(255) NOT NULL,
                         senha_hash VARCHAR(255) NOT NULL,
                         papel      VARCHAR(20) NOT NULL
);

CREATE UNIQUE INDEX uq_usuario_email ON usuario (LOWER(email));

-- Nasce opcional para não quebrar livros que já existam; o Passo 36 torna obrigatória
ALTER TABLE livro ADD COLUMN usuario_id UUID REFERENCES usuario (id);
CREATE INDEX idx_livro_usuario ON livro (usuario_id);