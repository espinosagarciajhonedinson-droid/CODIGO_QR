import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { CheckCircle, XCircle, AlertTriangle, UserCheck } from 'lucide-react';

export default function AccessValidator({ validateAccess }) {
  const [scanResult, setScanResult] = useState('');
  const [validationData, setValidationData] = useState(null);
  const [manualCode, setManualCode] = useState('');
  const scannerRef = useRef(null);

  useEffect(() => {
    const html5QrCode = new Html5Qrcode("qr-reader");
    scannerRef.current = html5QrCode;

    const startScanner = async () => {
      try {
        await html5QrCode.start(
          { facingMode: "environment" }, 
          {
            fps: 10,
            qrbox: { width: 250, height: 250 }
          },
          (decodedText) => {
            // Success callback
            html5QrCode.pause(true);
            processCode(decodedText);
            setTimeout(() => {
              if (scannerRef.current && html5QrCode.getState() === 2) {
                html5QrCode.resume();
              }
            }, 3000);
          },
          (errorMessage) => {
            // Ignore scan failures
          }
        );
      } catch (err) {
        console.error("Error starting scanner:", err);
      }
    };

    startScanner();

    return () => {
      if (html5QrCode.isScanning) {
        html5QrCode.stop().then(() => {
          html5QrCode.clear();
        }).catch(err => {
          console.error("Failed to clear html5Qrcode. ", err);
        });
      }
    };
  }, []);

  const processCode = (decodedText) => {
    setScanResult(decodedText);
    const result = validateAccess(decodedText);
    setValidationData(result);
    setManualCode('');
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if(manualCode.trim()) {
      processCode(manualCode.trim().toUpperCase());
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2>Validador de Puerta</h2>
        <p className="form-label mt-2">Escanea el código QR o ingresa el código manual para validar el acceso</p>
      </div>

      <div className="grid-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="card">
          <h3 className="mb-4">Escáner de Cámara</h3>
          <div id="qr-reader" style={{ width: '100%', overflow: 'hidden', borderRadius: '8px', border: '1px solid var(--primary)' }}></div>
          
          <div className="mt-6">
            <h4 className="mb-2" style={{ color: 'var(--text-light)' }}>Ingreso Manual</h4>
            <form onSubmit={handleManualSubmit} className="flex gap-2">
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ej. 9XV2PQ" 
                value={manualCode}
                onChange={e => setManualCode(e.target.value)}
                style={{ textTransform: 'uppercase' }}
              />
              <button type="submit" className="btn btn-primary">Validar</button>
            </form>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'flex-col', justifyContent: 'flex-start' }}>
          <h3 className="mb-4">Resultado de Validación</h3>
          
          {!validationData ? (
            <div className="text-center" style={{ padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              <UserCheck size={64} style={{ margin: '0 auto', marginBottom: '1rem', opacity: 0.3 }} />
              <p>Esperando escaneo...</p>
            </div>
          ) : (
            <div style={{ 
              padding: '2rem', 
              borderRadius: '12px', 
              backgroundColor: validationData.success ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `2px solid ${validationData.success ? 'var(--success)' : 'var(--danger)'}`,
              textAlign: 'center'
            }}>
              {validationData.success ? (
                <CheckCircle size={64} color="var(--success)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
              ) : (
                validationData.message.includes('duplicado') ? 
                  <AlertTriangle size={64} color="var(--danger)" style={{ margin: '0 auto', marginBottom: '1rem' }} /> :
                  <XCircle size={64} color="var(--danger)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
              )}
              
              <h2 style={{ color: validationData.success ? 'var(--success)' : 'var(--danger)', marginBottom: '0.5rem' }}>
                {validationData.success ? '¡ACCESO PERMITIDO!' : 'ACCESO DENEGADO'}
              </h2>
              <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-light)' }}>{validationData.message}</p>
              
              {validationData.guest && (
                <div style={{ textAlign: 'left', backgroundColor: 'var(--bg-dark)', padding: '1.5rem', borderRadius: '8px' }}>
                  <div className="mb-2"><strong style={{color: 'var(--text-muted)'}}>Invitado:</strong> <span style={{fontSize: '1.2rem', color: '#fff'}}>{validationData.guest.name}</span></div>
                  <div className="mb-2"><strong style={{color: 'var(--text-muted)'}}>Código:</strong> <span style={{fontFamily: 'monospace', color: 'var(--primary)'}}>{validationData.guest.id}</span></div>
                  <div className="mb-2"><strong style={{color: 'var(--text-muted)'}}>Acompañantes Permitidos:</strong> <span style={{fontSize: '1.2rem', color: '#fff'}}>{validationData.guest.passes}</span></div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
