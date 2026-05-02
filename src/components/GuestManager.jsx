import React, { useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';

export default function GuestManager({ guests, addGuest, removeGuest }) {
  const [name, setName] = useState('');
  const [passes, setPasses] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    addGuest({ name, passes });
    setName('');
    setPasses(1);
  };

  const exportToCSV = () => {
    const headers = ['ID,Nombre,Pases,Estado'];
    const rows = guests.map(g => `${g.id},"${g.name}",${g.passes},${g.status}`);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "invitados_vaiolet.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2>Gestor de Invitados</h2>
          <p className="form-label mt-2">Administra la lista de asistentes a la celebración</p>
        </div>
        <button onClick={exportToCSV} className="btn btn-outline">
          <Download size={18} />
          Exportar Lista
        </button>
      </div>

      <div className="grid-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="card" style={{ alignSelf: 'start' }}>
          <h3 className="mb-4">Agregar Invitado</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nombre del Invitado/Familia</label>
              <input 
                type="text" 
                className="form-input" 
                value={name} 
                onChange={e => setName(e.target.value)}
                placeholder="Ej. Familia Pérez"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Número de Pases (Admitidos)</label>
              <input 
                type="number" 
                min="1"
                className="form-input" 
                value={passes} 
                onChange={e => setPasses(Number(e.target.value))}
              />
            </div>
            <button type="submit" className="btn btn-primary w-full mt-4">
              <Plus size={18} />
              Agregar
            </button>
          </form>
        </div>

        <div className="card">
          <h3 className="mb-4">Lista Total: {guests.length} Invitados</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Pases</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {guests.map(g => (
                  <tr key={g.id}>
                    <td style={{ fontFamily: 'monospace', color: 'var(--primary)' }}>{g.id}</td>
                    <td>{g.name}</td>
                    <td>{g.passes}</td>
                    <td>
                      <span className={`badge ${g.status === 'Ingresó' ? 'badge-success' : 'badge-pending'}`}>
                        {g.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        onClick={() => removeGuest(g.id)}
                        className="btn btn-danger"
                        style={{ padding: '0.4rem', border: 'none', background: 'transparent' }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {guests.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center" style={{ padding: '2rem', color: 'var(--text-muted)' }}>
                      No hay invitados registrados aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
