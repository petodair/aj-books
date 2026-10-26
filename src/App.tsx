import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import EstantePage from './features/livros/EstantePage';
import LivroPage from './features/livros/LivroPage';
import LeitorPage from './features/livros/LeitorPage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EstantePage />} />
          <Route path="/livros/:id" element={<LivroPage />} />
          <Route path="/livros/:livroId/capitulos/:capituloId" element={<LeitorPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;