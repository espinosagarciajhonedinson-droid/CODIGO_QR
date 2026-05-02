import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Users, QrCode, ScanLine } from 'lucide-react';
import GuestManager from './components/GuestManager';
import InvitationGenerator from './components/InvitationGenerator';
import AccessValidator from './components/AccessValidator';
import './index.css';

// Helper to manage active nav class
function NavLink({ to, children, icon: Icon }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`nav-link ${isActive ? 'active' : ''}`}>
      <Icon size={20} />
      <span>{children}</span>
    </Link>
  );
}

function App() {
  const [guests, setGuests] = useState(() => {
    const saved = localStorage.getItem('guests15Vaiolet');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('guests15Vaiolet', JSON.stringify(guests));
  }, [guests]);

  const addGuest = (guest) => {
    // Generate unique ID
    const newGuest = {
      ...guest,
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      status: 'Pendiente'
    };
    setGuests([...guests, newGuest]);
  };

  const removeGuest = (id) => {
    setGuests(guests.filter(g => g.id !== id));
  };

  const validateAccess = (id) => {
    const pIndex = guests.findIndex(g => g.id === id);
    if (pIndex === -1) return { success: false, message: 'Invitación no encontrada' };
    
    if (guests[pIndex].status === 'Ingresó') {
      return { success: false, message: 'El código ya fue escaneado (Posible duplicado)', guest: guests[pIndex] };
    }

    const newGuests = [...guests];
    newGuests[pIndex].status = 'Ingresó';
    setGuests(newGuests);
    return { success: true, message: 'Acceso concedido', guest: newGuests[pIndex] };
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="sidebar">
          <div className="sidebar-title">
            <h2 className="title-elegant" style={{ fontSize: '2rem' }}>Vaiolet</h2>
            <div style={{ color: 'var(--primary)', letterSpacing: '2px', fontSize: '0.8rem', marginTop: '0.5rem' }}>15 AÑOS</div>
          </div>
          
          <NavLink to="/" icon={Users}>Gestor de Invitados</NavLink>
          <NavLink to="/invitations" icon={QrCode}>Invitaciones</NavLink>
          <NavLink to="/scanner" icon={ScanLine}>Validador (Puerta)</NavLink>
        </nav>

        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={<GuestManager guests={guests} addGuest={addGuest} removeGuest={removeGuest} />} 
            />
            <Route 
              path="/invitations" 
              element={<InvitationGenerator guests={guests} />} 
            />
            <Route 
              path="/scanner" 
              element={<AccessValidator validateAccess={validateAccess} />} 
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
