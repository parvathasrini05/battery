import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import Catalog from './pages/Catalog';
import Home from './pages/Home'; // ✅ MISSING IMPORT

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Landing Page - Set as root so it shows first */}
        <Route path="/" element={<Home />} />
        
        {/* 2. Authentication */}
        <Route path="/auth" element={<Auth />} />
        
        {/* 3. Catalog - Logged in users only */}
        <Route path="/catalog" element={<Catalog />} />

        {/* 4. Redirects and Fallbacks */}
        <Route path="/home" element={<Navigate to="/" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;