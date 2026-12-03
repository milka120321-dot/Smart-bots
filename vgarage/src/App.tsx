import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { Car } from './pages/Car';
import { Guides } from './pages/Guides';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Sos } from './pages/Sos';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sos" element={<Sos />} />
          <Route path="/services" element={<Services />} />
          <Route path="/car" element={<Car />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
