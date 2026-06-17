import React, { useState } from 'react';

const SimuladorCuotas = () => {
  const [nombre, setNombre] = useState('');
  const [monto, setMonto] = useState('');
  const [tasa, setTasa] = useState('');
  const [plazo, setPlazo] = useState('');
  const [cuota, setCuota] = useState(null);

  const calcularCuota = () => {
    const m = parseFloat(monto) || 0;
    const t = parseFloat(tasa) || 0;
    const p = parseInt(plazo) || 1;

    if (m > 0 && p > 0) {
      const valorCuota = (m + (m * t / 100)) / p;
      setCuota(valorCuota);
    } else {
      setCuota(null);
    }
  };

  const obtenerAlertaClase = (valor) => {
    if (valor > 250000) return 'alert-danger text-danger fw-bold';
    if (valor >= 100000) return 'alert-warning text-dark fw-bold';
    return 'alert-secondary text-secondary fw-bold';
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-sm-12">
          <div className="card shadow p-4 border-0 rounded-3">
            <h3 className="text-center text-primary mb-4">Simulador de Cuotas de Crédito</h3>
            
            <div className="mb-3">
              <label className="form-label text-secondary">Nombre del Cliente</label>
              <input 
                type="text" 
                className="form-control" 
                value={nombre} 
                onChange={(e) => setNombre(e.target.value)} 
                placeholder="Ej. Juan Pérez"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary">Monto del Préstamo ($)</label>
              <input 
                type="number" 
                className="form-control" 
                value={monto} 
                onChange={(e) => setMonto(e.target.value)} 
                placeholder="Ej. 1000000"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary">Tasa de Interés (%)</label>
              <input 
                type="number" 
                className="form-control" 
                value={tasa} 
                onChange={(e) => setTasa(e.target.value)} 
                placeholder="Ej. 5"
              />
            </div>

            <div className="mb-4">
              <label className="form-label text-secondary">Plazo (Meses)</label>
              <input 
                type="number" 
                className="form-control" 
                value={plazo} 
                onChange={(e) => setPlazo(e.target.value)} 
                placeholder="Ej. 12"
              />
            </div>

            <button 
              className="btn btn-primary w-100 py-2 rounded-2 shadow-sm text-uppercase fw-semibold" 
              onClick={calcularCuota}
            >
              Simular Crédito
            </button>

            {cuota !== null && (
              <div className={`alert ${obtenerAlertaClase(cuota)} mt-4 text-center border-0 rounded-2 shadow-inner`} role="alert">
                <span className="d-block mb-1 text-muted small text-uppercase">Resultado para {nombre || 'Cliente'}</span>
                <span className="fs-4">${Math.round(cuota).toLocaleString('es-CL')} / mes</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimuladorCuotas;