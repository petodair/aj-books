import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import EstantePage from './features/livros/EstantePage';
import LivroPage from './features/livros/LivroPage';
import LeitorPage from './features/livros/LeitorPage';
import CapituloFormPage from './features/livros/CapituloFormPage';
import LivroFormPage from './features/livros/LivroFormPage';
import ImportarDocxPage from './features/livros/ImportarDocxPage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EstantePage />} />
          <Route path="/livros/:id" element={<LivroPage />} />
          <Route path="/livros/:livroId/capitulos/:capituloId" element={<LeitorPage />} />
          <Route path="/livros/novo" element={<LivroFormPage />} />
          <Route path="/livros/:id/editar" element={<LivroFormPage />} />
          <Route path="/livros/:livroId/capitulos/novo" element={<CapituloFormPage />} />
          <Route
            path="/livros/:livroId/capitulos/:capituloId/editar"
            element={<CapituloFormPage />}
          />
          <Route path="/livros/:livroId/importar" element={<ImportarDocxPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;