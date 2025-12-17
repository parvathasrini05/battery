import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import Catalog from './pages/Catalog';
import Home from './pages/Home';

import MainLayout from './components/MainLayout';


// Mock component for pages we haven't built yet
const Placeholder = ({ title }) => <div className="p-10 text-center text-2xl font-bold">{title} Page Coming Soon</div>;

function App() {
  // Logic to check if user has a valid session
  const isAuthenticated = () => !!localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  return (
    <Router>
      <Routes>
        {/* --- 1. PUBLIC ROUTES (No Navbar/Footer) --- */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />

        {/* --- 2. PROTECTED ROUTES (Wrapped in MainLayout) --- */}
        <Route element={isAuthenticated() ? <MainLayout /> : <Navigate to="/auth" />}>
          
          {/* Catalog: Available to all logged-in users */}
          <Route path="/catalog" element={<Catalog />} />

          {/* Service & Warranty: Available to all logged-in users */}
          <Route path="/service" element={<Placeholder title="Service Request" />} />
          <Route path="/warranty" element={<Placeholder title="Warranty Check" />} />

          {/* --- 3. ADMIN ONLY ROUTES --- */}
          {userRole === 'ADMIN' && (
            <>
              <Route path="/admin" element={<Placeholder title="Admin Dashboard" />} />
              <Route path="/claims" element={<Placeholder title="Claims Management" />} />
            </>
          )}

          {/* Redirect /home to root inside the layout if logged in */}
          <Route path="/home" element={<Navigate to="/catalog" />} />
        </Route>

        {/* --- 4. FALLBACK --- */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;