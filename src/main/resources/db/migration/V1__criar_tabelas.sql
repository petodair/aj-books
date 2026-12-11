CREATE TABLE livro (
                       id           UUID PRIMARY KEY,
                       titulo       VARCHAR(255) NOT NULL,
                       sinopse      TEXT,
                       capa_url     VARCHAR(1000),
                       fundo_url    VARCHAR(1000),
                       publicado_em DATE,
                       status       VARCHAR(20) NOT NULL
);

CREATE TABLE capitulo (
                          id                UUID PRIMARY KEY,
                          livro_id          UUID NOT NULL REFERENCES livro (id) ON DELETE CASCADE,
                          ordem             INTEGER NOT NULL,
                          titulo            VARCHAR(255) NOT NULL,
                          conteudo_markdown TEXT NOT NULL,
                          CONSTRAINT uq_capitulo_ordem UNIQUE (livro_id, ordem)
);

CREATE INDEX idx_capitulo_livro ON capitulo (livro_id);