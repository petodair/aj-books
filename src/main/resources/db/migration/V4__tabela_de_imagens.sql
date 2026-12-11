CREATE TABLE imagem (
                        id            UUID PRIMARY KEY,
                        tipo_conteudo VARCHAR(50) NOT NULL,
                        dados         BYTEA NOT NULL,
                        usuario_id    UUID NOT NULL REFERENCES usuario (id),
                        criado_em     TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);