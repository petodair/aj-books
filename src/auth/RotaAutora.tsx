import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './contexto';

export default function RotaAutora() {
  const { ehAutora } = useAuth();
  const location = useLocation();

  if (!ehAutora) {
    return <Navigate to="/entrar" replace state={{ de: location.pathname }} />;
  }
  return <Outlet />;
}