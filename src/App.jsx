import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import { InitProvider } from "./contexts/InitContext";
import MainLayout from "./layouts/MainLayout";
import CadastroPage from "./pages/CadastroPage";
import ListaPage from "./pages/ListaPage";
import VisualizacaoPage from "./pages/VisualizacaoPage";
import CursoCadastroPage from "./pages/CursoCadastroPage";
import CursoListaPage from "./pages/CursoListaPage";
import CursoVisualizacaoPage from "./pages/CursoVisualizacaoPage";

export default function App() {
  return (
    <ErrorBoundary>
      <InitProvider>
        <Router>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/cadastrar" element={<CadastroPage />} />
              <Route path="/cadastrar/:id" element={<CadastroPage />} />
              <Route path="/listar" element={<ListaPage />} />
              <Route path="/visualizar/:id" element={<VisualizacaoPage />} />

              <Route path="/cadastrar/cursos" element={<CursoCadastroPage />} />
              <Route path="/cadastrar/cursos/:id" element={<CursoCadastroPage />} />
              <Route path="/listar/cursos" element={<CursoListaPage />} />
              <Route path="/visualizar/cursos/:id" element={<CursoVisualizacaoPage />} />

              <Route path="/" element={<CadastroPage />} />
            </Route>
          </Routes>
        </Router>
      </InitProvider>
    </ErrorBoundary>
  );
}
