import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import LoginPage from './auth/LoginPage';
import RotaAutora from './auth/RotaAutora';
import CapituloFormPage from './features/livros/CapituloFormPage';
import EstantePage from './features/livros/EstantePage';
import ImportarDocxPage from './features/livros/ImportarDocxPage';
import LeitorPage from './features/livros/LeitorPage';
import LivroFormPage from './features/livros/LivroFormPage';
import LivroPage from './features/livros/LivroPage';
import TrocarSenhaPage from './auth/TrocarSenhaPage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Públicas */}
            <Route path="/" element={<EstantePage />} />
            <Route path="/entrar" element={<LoginPage />} />
            <Route path="/livros/:id" element={<LivroPage />} />
            <Route
              path="/livros/:livroId/capitulos/:capituloId"
              element={<LeitorPage />}
            />

            {/* Só a autora */}
            <Route element={<RotaAutora />}>
              <Route path="/conta/senha" element={<TrocarSenhaPage />} />
              <Route path="/livros/novo" element={<LivroFormPage />} />
              <Route path="/livros/:id/editar" element={<LivroFormPage />} />
              <Route
                path="/livros/:livroId/capitulos/novo"
                element={<CapituloFormPage />}
              />
              <Route
                path="/livros/:livroId/capitulos/:capituloId/editar"
                element={<CapituloFormPage />}
              />
              <Route
                path="/livros/:livroId/importar"
                element={<ImportarDocxPage />}
              />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;