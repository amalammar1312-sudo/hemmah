import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import { routes } from './routes.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {routes.map((r) => <Route key={r.path} path={r.path} element={r.protected ? <ProtectedRoute>{r.element}</ProtectedRoute> : r.element} />)}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
