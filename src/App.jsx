import { PerfilCandidato } from './pages/PerfilCandidato/PerfilCandidato';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota da tela PerfilCandidato */}
        <Route path="/perfil" element={<PerfilCandidato />} />
        {/* Rota dos zotos*/}
        
        {/* Rota fallback (caso acessar caminho inexistente)*/}
        <Route path="*" element={<Navigate to="/perfil" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;