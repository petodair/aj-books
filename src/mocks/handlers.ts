import { http, HttpResponse } from 'msw';
import { capitulos, livros } from './dados';
import type { Capitulo, CapituloInput, Livro, LivroInput } from '../types/livro';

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

   http.post('/api/livros', async ({ request }) => {
    const dados = (await request.json()) as LivroInput;
    const novo: Livro = { ...dados, id: crypto.randomUUID() };
    livros.push(novo);
    return HttpResponse.json(novo, { status: 201 });
  }),

  http.put('/api/livros/:id', async ({ params, request }) => {
    const indice = livros.findIndex((l) => l.id === params.id);
    if (indice < 0) return new HttpResponse(null, { status: 404 });
    const dados = (await request.json()) as LivroInput;
    livros[indice] = { ...dados, id: livros[indice].id };
    return HttpResponse.json(livros[indice]);
  }),

  http.delete('/api/livros/:id', ({ params }) => {
    const indice = livros.findIndex((l) => l.id === params.id);
    if (indice < 0) return new HttpResponse(null, { status: 404 });
    livros.splice(indice, 1);
    for (let i = capitulos.length - 1; i >= 0; i--) {
      if (capitulos[i].livroId === params.id) capitulos.splice(i, 1);
    }
    return new HttpResponse(null, { status: 204 });
  }),

  http.post('/api/livros/:id/capitulos', async ({ params, request }) => {
    const dados = (await request.json()) as CapituloInput;
    const livroId = String(params.id);
    const ordem = capitulos.filter((c) => c.livroId === livroId).length + 1;
    const novo: Capitulo = { ...dados, id: crypto.randomUUID(), livroId, ordem };
    capitulos.push(novo);
    return HttpResponse.json(novo, { status: 201 });
  }),

  http.put('/api/capitulos/:id', async ({ params, request }) => {
    const indice = capitulos.findIndex((c) => c.id === params.id);
    if (indice < 0) return new HttpResponse(null, { status: 404 });
    const dados = (await request.json()) as CapituloInput;
    capitulos[indice] = { ...capitulos[indice], ...dados };
    return HttpResponse.json(capitulos[indice]);
  }),

  http.delete('/api/capitulos/:id', ({ params }) => {
    const indice = capitulos.findIndex((c) => c.id === params.id);
    if (indice < 0) return new HttpResponse(null, { status: 404 });
    capitulos.splice(indice, 1);
    return new HttpResponse(null, { status: 204 });
  }),
];