import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth';
import { BottomNav } from './components/BottomNav';
import { Cabinet } from './pages/Cabinet';
import { Car } from './pages/Car';
import { Guides } from './pages/Guides';
import { Home } from './pages/Home';
import { Register } from './pages/Register';
import { Services } from './pages/Services';
import { Sos } from './pages/Sos';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sos" element={<Sos />} />
            <Route path="/services" element={<Services />} />
            <Route path="/car" element={<Car />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cabinet" element={<Cabinet />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <BottomNav />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
