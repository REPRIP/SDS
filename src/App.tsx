import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CasesPage } from './pages/CasesPage';
import { CasePage } from './pages/CasePage';
import { GraphPage } from './pages/GraphPage';
import { DashboardPage } from './pages/DashboardPage';
import './styles/index.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-light" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/case/:slug" element={<CasePage />} />
            <Route path="/graph" element={<GraphPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
