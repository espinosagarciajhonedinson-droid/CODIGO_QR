import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Image as ImageIcon } from 'lucide-react';

export default function InvitationGenerator({ guests }) {
  const [selectedGuestId, setSelectedGuestId] = useState('');
  const qrRef = useRef(null);

  const selectedGuest = guests.find(g => g.id === selectedGuestId);

  const downloadCard = () => {
    // In a real robust implementation, we would use html2canvas to download the full div
    // For this prototype, we'll download just the SVG or provide instructions
    alert("Para guardar: Toma una captura de pantalla de la invitación, o en la versión final usaremos html2canvas para descargarla como imagen automáticamente.");
  };

  return (
    <div>
      <div className="mb-6">
        <h2>Generar Invitaciones</h2>
        <p className="form-label mt-2">Selecciona un invitado para generar su pase exclusivo</p>
      </div>

      <div className="grid-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="card" style={{ alignSelf: 'start' }}>
          <h3 className="mb-4">Seleccionar Invitado</h3>
          <div className="form-group">
            <select 
              className="form-input" 
              value={selectedGuestId} 
              onChange={e => setSelectedGuestId(e.target.value)}
            >
              <option value="">-- Elige un invitado --</option>
              {guests.map(g => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>

          {selectedGuest && (
            <div className="mt-4">
              <div className="form-label mb-2">Detalles:</div>
              <div style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>
                <strong>Pases:</strong> {selectedGuest.passes}
              </div>
              <div style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
                <strong>Estado:</strong> {selectedGuest.status}
              </div>
              <button onClick={downloadCard} className="btn btn-primary w-full">
                <Download size={18} />
                Descargar Invitación
              </button>
            </div>
          )}
        </div>

        <div className="card flex justify-center items-center" style={{ minHeight: '600px' }}>
          {selectedGuest ? (
            <div className="invitation-wrapper" ref={qrRef}>
              <div className="invitation-card">
                <div className="invitation-header">
                  <div style={{ color: 'var(--primary)', letterSpacing: '4px', fontSize: '0.9rem', marginBottom: '1rem' }}>ESTÁS INVITADO A MIS</div>
                  <h1 className="title-elegant" style={{ fontSize: '4rem', lineHeight: '1' }}>15 Años</h1>
                  <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem', color: '#fff' }}>Vaiolet</h2>
                </div>

                <div className="invitation-body">
                  <div style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>
                    {selectedGuest.name}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--primary)', marginTop: '0.5rem' }}>
                    VACANTES: {selectedGuest.passes}
                  </div>

                  <div className="qr-container">
                    <QRCodeSVG 
                      value={selectedGuest.id} 
                      size={150}
                      bgColor={"#ffffff"}
                      fgColor={"#000000"}
                      level={"H"}
                    />
                  </div>

                  <div className="code-display">
                    {selectedGuest.id}
                  </div>
                  
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '250px', lineHeight: '1.4' }}>
                    Presentar este código en la entrada para validar acceso
                  </div>
                  
                  <div style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(212,175,55,0.3)', paddingTop: '1rem', width: '100%' }}>
                    <div style={{ fontSize: '0.9rem', color: '#fff' }}>28 DE NOVIEMBRE 2026</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lugar y hora por definir</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center" style={{ color: 'var(--text-muted)' }}>
              <ImageIcon size={48} style={{ margin: '0 auto', marginBottom: '1rem', opacity: 0.5 }} />
              <p>Selecciona un invitado de la lista para previsualizar su invitación</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
