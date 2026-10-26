import { http, HttpResponse } from 'msw';
import { capitulos, livros } from './dados';

export const handlers = [
  http.get('/api/livros', () => HttpResponse.json(livros)),

  http.get('/api/livros/:id', ({ params }) => {
    const livro = livros.find((l) => l.id === params.id);
    return livro
      ? HttpResponse.json(livro)
      : new HttpResponse(null, { status: 404 });
  }),

  http.get('/api/livros/:id/capitulos', ({ params }) => {
    const lista = capitulos
      .filter((c) => c.livroId === params.id)
      .sort((a, b) => a.ordem - b.ordem);
    return HttpResponse.json(lista);
  }),

  http.get('/api/capitulos/:id', ({ params }) => {
    const capitulo = capitulos.find((c) => c.id === params.id);
    return capitulo
      ? HttpResponse.json(capitulo)
      : new HttpResponse(null, { status: 404 });
  }),
];