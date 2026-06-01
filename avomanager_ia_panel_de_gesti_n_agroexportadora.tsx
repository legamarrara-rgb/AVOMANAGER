import React, { useState, useEffect } from 'react';

// === CONFIGURACIÓN Y COMPONENTES ICONO (SVG Personalizados para Fiabilidad Absoluta) ===
const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
    </svg>
  ),
  Quality: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
  ColdChain: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  Documents: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  Alerts: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  Chat: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  Trend: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  )
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // --- ESTADO GLOBAL SIMULADO ---
  const [tempFalla, setTempFalla] = useState(false);
  const [temperatura, setTemperatura] = useState(4.8);
  const [humedad, setHumedad] = useState(87.5);
  const [etileno, setEtileno] = useState(0.12);
  const [alertas, setAlertas] = useState([
    { id: 1, tipo: 'info', mensaje: 'Sistema AVOMANAGER IA inicializado correctamente.', hora: '08:00 AM' },
    { id: 2, tipo: 'success', mensaje: 'Lote #AVO-2026-04A verificado con SENASA. Listo para despacho.', hora: '08:30 AM' }
  ]);

  // Gestión de lotes en recepción
  const [lotes, setLotes] = useState([
    { id: 'AVO-2026-05A', productor: 'Fundo Alto Larán', toneladas: 18.5, materiaSeca: 23.4, calibre: '18-20', defectos: '1.2%', estado: 'Aprobado', mercado: 'Rotterdam, NL' },
    { id: 'AVO-2026-05B', productor: 'Agropecuaria El Sol', toneladas: 12.2, materiaSeca: 19.5, calibre: '22-24', defectos: '9.8%', estado: 'Pendiente', mercado: 'Ninguno' },
    { id: 'AVO-2026-05C', productor: 'Chavimochic Agrícola', toneladas: 24.0, materiaSeca: 21.8, calibre: '16-18', defectos: '2.5%', estado: 'Aprobado', mercado: 'Shanghai, CN' },
    { id: 'AVO-2026-05D', productor: 'Huertas del Valle', toneladas: 8.4, materiaSeca: 17.2, calibre: '26', defectos: '18.4%', estado: 'Rechazado', mercado: 'Descarte Local' }
  ]);

  // Datos para nueva evaluación de calidad simulada
  const [nuevoLote, setNuevoLote] = useState({
    productor: 'Agrícola Virú',
    materiaSeca: 22.5,
    defectos: 3.5,
    calibre: '18'
  });
  const [evaluando, setEvaluando] = useState(false);

  // Lista de chequeo documental
  const [documentos, setDocumentos] = useState([
    { id: 'cert-fito', nombre: 'Certificado Fitosanitario (SENASA)', estado: 'Completado', obligatorio: true },
    { id: 'cert-origen', nombre: 'Certificado de Origen', estado: 'Completado', obligatorio: true },
    { id: 'global-gap', nombre: 'Certificación GlobalG.A.P.', estado: 'Completado', obligatorio: true },
    { id: 'bill-lading', nombre: 'Bill of Lading (B/L)', estado: 'Pendiente', obligatorio: true },
    { id: 'duas', nombre: 'Declaración Única de Aduanas (DUA)', estado: 'En Progreso', obligatorio: true }
  ]);

  // Chatbot inteligente
  const [chatInput, setChatInput] = useState('');
  const [chatLog, setChatLog] = useState([
    { sender: 'ia', message: '¡Hola! Soy AVOMANAGER IA. Monitoreo activamente las exportaciones de Palta Hass en tiempo real. ¿En qué puedo asistirte hoy?' }
  ]);

  // --- EFECTOS DE TELEMETRÍA EN VIVO ---
  useEffect(() => {
    const interval = setInterval(() => {
      if (tempFalla) {
        // Simular calentamiento crítico en contenedor
        setTemperatura(prev => {
          const nuevaTemp = +(prev + 0.3).toFixed(1);
          if (nuevaTemp >= 9.5 && !alertas.some(a => a.mensaje.includes('CRÍTICA: Temperatura'))) {
            setAlertas(prevAlertas => [
              { id: Date.now(), tipo: 'danger', mensaje: 'CRÍTICA: Temperatura de contenedor por encima del umbral seguro (9.5°C). Riesgo de maduración prematura de Palta Hass.', hora: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
              ...prevAlertas
            ]);
          }
          return nuevaTemp;
        });
        setHumedad(prev => +(prev - 0.2).toFixed(1));
        setEtileno(prev => +(prev + 0.05).toFixed(2));
      } else {
        // Oscilaciones normales y seguras
        setTemperatura(prev => {
          const delta = (Math.random() - 0.5) * 0.2;
          const target = +(prev + delta).toFixed(1);
          return target < 4.5 ? 4.5 : target > 5.5 ? 5.5 : target;
        });
        setHumedad(prev => {
          const delta = (Math.random() - 0.5) * 0.4;
          const target = +(prev + delta).toFixed(1);
          return target < 85.0 ? 85.0 : target > 90.0 ? 90.0 : target;
        });
        setEtileno(prev => {
          const delta = (Math.random() - 0.5) * 0.01;
          const target = +(prev + delta).toFixed(2);
          return target < 0.05 ? 0.05 : target > 0.18 ? 0.18 : target;
        });
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [tempFalla, alertas]);

  // --- EVENTOS INTERACTIVOS ---
  const handleSimularCalidad = () => {
    setEvaluando(true);
    setTimeout(() => {
      const apto = nuevoLote.materiaSeca >= 21.0 && nuevoLote.defectos <= 10.0;
      const finalEstado = apto ? 'Aprobado' : 'Rechazado';
      const nuevoId = `AVO-2026-05${String.fromCharCode(65 + lotes.length)}`;
      
      const loteEvaluado = {
        id: nuevoId,
        productor: nuevoLote.productor,
        toneladas: +(Math.random() * 15 + 5).toFixed(1),
        materiaSeca: parseFloat(nuevoLote.materiaSeca),
        calibre: `Calibre ${nuevoLote.calibre}`,
        defectos: `${nuevoLote.defectos}%`,
        estado: finalEstado,
        mercado: apto ? 'Rotterdam, NL' : 'Descarte Local'
      };

      setLotes(prev => [loteEvaluado, ...prev]);
      setAlertas(prev => [
        { 
          id: Date.now(), 
          tipo: apto ? 'success' : 'warning', 
          mensaje: `Inspección IA Finalizada: Lote ${nuevoId} de ${nuevoLote.productor} ${apto ? 'APTO para exportación (MS: ' + nuevoLote.materiaSeca + '%)' : 'RECHAZADO por no cumplir estándares'}`, 
          hora: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
        },
        ...prev
      ]);
      setEvaluando(false);
    }, 2000);
  };

  const toggleDocumento = (id) => {
    setDocumentos(prev => prev.map(doc => {
      if (doc.id === id) {
        const nuevoEst = doc.estado === 'Completado' ? 'Pendiente' : 'Completado';
        return { ...doc, estado: nuevoEst };
      }
      return doc;
    }));
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatLog(prev => [...prev, { sender: 'user', message: userMsg }]);
    setChatInput('');

    // Respuestas automáticas simuladas enfocadas en el dominio de Palta Hass
    setTimeout(() => {
      let response = '';
      const normalizado = userMsg.toLowerCase();
      if (normalizado.includes('materia seca') || normalizado.includes('cosecha')) {
        response = 'Para la palta Hass de exportación, el estándar mínimo de materia seca requerido por SENASA y los mercados internacionales es del 21.5% al 22% para garantizar una maduración uniforme y excelente sabor en destino.';
      } else if (normalizado.includes('frio') || normalizado.includes('temperatura') || normalizado.includes('cadena')) {
        response = 'La palta Hass debe transportarse en una cadena de frío constante entre 4.0°C y 6.0°C con una humedad relativa del 85-90%. Temperaturas mayores aceleran la maduración y la liberación de etileno, reduciendo la vida de anaquel.';
      } else if (normalizado.includes('defecto') || normalizado.includes('calidad')) {
        response = 'AVOMANAGER IA evalúa defectos visuales como daños mecánicos, trips, y antracnosis. Un lote con más de un 10% de frutos con daños moderados/severos o calibres fuera de rango estándar es descartado de la línea de exportación.';
      } else if (normalizado.includes('alerta') || normalizado.includes('riesgo')) {
        response = tempFalla 
          ? '¡Atención! Actualmente tenemos una alerta crítica de temperatura (cadena de frío rota). Recomiendo activar el protocolo de emergencia e inspeccionar físicamente el termorregistro del contenedor.' 
          : 'El sistema reporta estabilidad total. No hay riesgos inminentes detectados en los contenedores en tránsito.';
      } else {
        response = 'Entendido. Como agente AVOMANAGER IA, estoy supervisando la trazabilidad, control fitosanitario e indicadores predictivos del mercado de Rotterdam y EE.UU. ¿Deseas un análisis de rentabilidad logística?';
      }
      setChatLog(prev => [...prev, { sender: 'ia', message: response }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* HEADER DE AVOMANAGER IA */}
      <header className="bg-emerald-950/60 border-b border-emerald-900/60 backdrop-blur px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30 shadow-inner">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C7.5 2 3.5 5.2 3.5 11c0 3.5 2 7.5 5.5 10.2 1.2.9 2 1.3 3 1.3s1.8-.4 3-1.3c3.5-2.7 5.5-6.7 5.5-10.2C20.5 5.2 16.5 2 12 2zm0 15c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z"/>
            </svg>
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-wide bg-gradient-to-r from-emerald-400 via-emerald-300 to-lime-400 bg-clip-text text-transparent">
              AVOMANAGER IA
            </h1>
            <p className="text-xs text-emerald-500/80 font-medium">Gestión Integral de Exportación de Palta Hass</p>
          </div>
        </div>

        {/* ESTADOS RÁPIDOS */}
        <div className="flex items-center gap-4 text-xs">
          <div className="bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>Agente IA: <strong className="text-emerald-400">Activo</strong></span>
          </div>
          <div className="bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
            <span>Cadena de Frío: </span>
            <span className={`font-bold ${tempFalla ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>
              {tempFalla ? 'CRÍTICA' : 'OPTIMAL'}
            </span>
          </div>
        </div>
      </header>

      {/* DISEÑO PRINCIPAL */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* MENÚ DE NAVEGACIÓN LATERAL */}
        <aside className="w-full md:w-64 bg-slate-900/40 border-r border-slate-900 p-4 flex flex-col gap-2 justify-between">
          <div className="space-y-1.5">
            <p className="text-[10px] uppercase font-bold text-slate-500 px-3 mb-2 tracking-wider">Módulos del Sistema</p>
            
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icons.Dashboard />
              <span>Vista General</span>
            </button>

            <button 
              onClick={() => setActiveTab('calidad')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'calidad' 
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icons.Quality />
              <span>Control de Calidad (IA)</span>
            </button>

            <button 
              onClick={() => setActiveTab('frio')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'frio' 
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icons.ColdChain />
              <span>Cadena de Frío</span>
            </button>

            <button 
              onClick={() => setActiveTab('documentos')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'documentos' 
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icons.Documents />
              <span>Trazabilidad y Dctos.</span>
            </button>

            <button 
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all relative ${
                activeTab === 'chat' 
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icons.Chat />
              <span>Asistente Inteligente</span>
              <span className="absolute right-3 top-3.5 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
            </button>
          </div>

          {/* SIMULADOR DE INCIDENTES RÁPIDOS */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 mt-6">
            <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
              <Icons.Alerts />
              Simulador de Escenarios
            </h4>
            <p className="text-[11px] text-slate-400 mb-3">Modifica parámetros para evaluar la respuesta de alertas del agente inteligente.</p>
            <button
              onClick={() => setTempFalla(!tempFalla)}
              className={`w-full text-xs py-2 px-3 rounded-lg font-semibold transition-all ${
                tempFalla 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-600/20'
              }`}
            >
              {tempFalla ? '🔴 Detener Falla de Frío' : '⚠️ Forzar Falla en Contenedor'}
            </button>
          </div>
        </aside>

        {/* ÁREA DE CONTENIDO */}
        <main className="flex-1 p-6 overflow-y-auto">
          
          {/* TABS 1: VISTA GENERAL (DASHBOARD) */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Consola de Operaciones</h2>
                  <p className="text-sm text-slate-400">Resumen y estado de la campaña agroexportadora activa.</p>
                </div>
                <div className="bg-emerald-650/10 border border-emerald-500/20 px-4 py-2 rounded-xl text-xs text-emerald-400 flex items-center gap-2">
                  <Icons.Trend />
                  <span>Destino Predominante: <strong>Unión Europea (Rotterdam)</strong></span>
                </div>
              </div>

              {/* CONTENEDORES DE INDICADORES EN VIVO */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* TEMPERATURA */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-slate-400 font-medium">Temperatura (Tránsito)</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${tempFalla ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                      Ideal: 4-6°C
                    </span>
                  </div>
                  <div className="my-3">
                    <span className="text-3xl font-extrabold">{temperatura}°C</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${tempFalla ? 'bg-red-500' : 'bg-emerald-500'}`} 
                      style={{ width: `${Math.min(100, (temperatura / 12) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* HUMEDAD */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-slate-400 font-medium">Humedad Relativa</span>
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full">Ideal: 85-90%</span>
                  </div>
                  <div className="my-3">
                    <span className="text-3xl font-extrabold">{humedad}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${humedad}%` }}></div>
                  </div>
                </div>

                {/* EMISIÓN ETILENO */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-slate-400 font-medium">Gas Etileno (PPM)</span>
                    <span className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">Umbral: &lt;0.5</span>
                  </div>
                  <div className="my-3">
                    <span className="text-3xl font-extrabold">{etileno} ppm</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 transition-all duration-1000" style={{ width: `${(etileno / 1.5) * 100}%` }}></div>
                  </div>
                </div>

                {/* LOTES PROCESADOS */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-slate-400 font-medium">Tasa de Aceptación IA</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">Calidad General</span>
                  </div>
                  <div className="my-3">
                    <span className="text-3xl font-extrabold">
                      {Math.round((lotes.filter(l => l.estado === 'Aprobado').length / lotes.length) * 100)}%
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Aprobados: {lotes.filter(l => l.estado === 'Aprobado').length} de {lotes.length} lotes recibidos.
                  </div>
                </div>

              </div>

              {/* SECCIÓN INTERACTIVA: ALERTAS DEL AGENTE + HISTORIAL */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* TABLA DE LOTES RECIENTES */}
                <div className="lg:col-span-2 bg-slate-900/40 border border-slate-900 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <Icons.Quality />
                      Recepción de Lotes e Inspección de Calidad
                    </h3>
                    <button 
                      onClick={() => setActiveTab('calidad')} 
                      className="text-xs text-emerald-400 hover:underline"
                    >
                      Nueva Evaluación
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                        <tr>
                          <th className="py-3 px-4">Lote ID</th>
                          <th className="py-3 px-4">Productor</th>
                          <th className="py-3 px-4 text-center">Mat. Seca</th>
                          <th className="py-3 px-4 text-center">Defectos</th>
                          <th className="py-3 px-4">Estado IA</th>
                          <th className="py-3 px-4">Mercado Final</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {lotes.map(lote => (
                          <tr key={lote.id} className="hover:bg-slate-900/30 transition-colors">
                            <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">{lote.id}</td>
                            <td className="py-3.5 px-4 font-medium">{lote.productor}</td>
                            <td className="py-3.5 px-4 text-center font-bold">{lote.materiaSeca}%</td>
                            <td className="py-3.5 px-4 text-center text-slate-400">{lote.defectos}</td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                lote.estado === 'Aprobado' 
                                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' 
                                  : lote.estado === 'Rechazado'
                                  ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                                  : 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                              }`}>
                                {lote.estado}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-slate-400 font-medium">{lote.mercado}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* CENTRO DE ALERTAS EN TIEMPO REAL */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base mb-4 flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                      Alertas IA y Registro Fitosanitario
                    </h3>
                    <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                      {alertas.map(alert => (
                        <div 
                          key={alert.id} 
                          className={`p-3 rounded-xl border text-xs leading-relaxed transition-all ${
                            alert.tipo === 'danger' 
                              ? 'bg-red-950/40 border-red-800 text-red-200' 
                              : alert.tipo === 'warning'
                              ? 'bg-amber-950/40 border-amber-800 text-amber-200'
                              : alert.tipo === 'success'
                              ? 'bg-emerald-950/40 border-emerald-900 text-emerald-200'
                              : 'bg-slate-900 border-slate-800 text-slate-300'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-bold uppercase tracking-wider text-[9px] text-slate-400">{alert.tipo}</span>
                            <span className="text-[10px] text-slate-500">{alert.hora}</span>
                          </div>
                          {alert.mensaje}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800/80">
                    <p className="text-[11px] text-slate-500 text-center">AVOMANAGER IA analiza datos cada 3 segundos automáticamente.</p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TABS 2: CONTROL DE CALIDAD INTERACTIVO */}
          {activeTab === 'calidad' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Evaluación Tecnológica del Fruto</h2>
                <p className="text-sm text-slate-400">Determina automáticamente la elegibilidad de exportación según materia seca y defectos visuales.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* SIMULADOR DE ESCANER DE FRUTA */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-5">
                  <h3 className="font-bold text-lg text-emerald-400">Analizador Óptico & Fisicoquímico</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Productor / Agropecuaria</label>
                      <input 
                        type="text" 
                        value={nuevoLote.productor}
                        onChange={(e) => setNuevoLote({...nuevoLote, productor: e.target.value})}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1">Materia Seca (%)</label>
                        <input 
                          type="number" 
                          step="0.1"
                          value={nuevoLote.materiaSeca}
                          onChange={(e) => setNuevoLote({...nuevoLote, materiaSeca: e.target.value})}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                        <span className="text-[10px] text-slate-500">Mínimo óptimo: 21.0%</span>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1">Porcentaje de Defectos (%)</label>
                        <input 
                          type="number" 
                          step="0.1"
                          value={nuevoLote.defectos}
                          onChange={(e) => setNuevoLote({...nuevoLote, defectos: e.target.value})}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                        <span className="text-[10px] text-slate-500">Máximo tolerable: 10%</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Calibre Promedio</label>
                      <select 
                        value={nuevoLote.calibre}
                        onChange={(e) => setNuevoLote({...nuevoLote, calibre: e.target.value})}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="16">Calibre 16 (Grande)</option>
                        <option value="18">Calibre 18 (Estándar)</option>
                        <option value="20">Calibre 20 (Estándar)</option>
                        <option value="22">Calibre 22 (Pequeño)</option>
                        <option value="26">Calibre 26 (Descarte exportación)</option>
                      </select>
                    </div>

                    <button 
                      onClick={handleSimularCalidad}
                      disabled={evaluando}
                      className="w-full bg-gradient-to-r from-emerald-600 to-lime-600 hover:from-emerald-500 hover:to-lime-500 text-slate-950 font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      {evaluando ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Procesando Diagnóstico IA...</span>
                        </>
                      ) : (
                        <>
                          <Icons.Quality />
                          <span>Analizar Lote y Determinar Aptitud</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* REQUISITOS GENERALES DE EXPORTACIÓN PÁLTA HASS */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-lg">Parámetros de Evaluación Técnica</h3>
                  <p className="text-xs text-slate-400">AVOMANAGER IA automatiza el descarte basándose en criterios normativos globales de primer nivel.</p>
                  
                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                      <h4 className="font-bold text-emerald-400 mb-1">1. Materia Seca (Madurez)</h4>
                      <p className="text-slate-400">Mínimo estricto del 21.0%. Valores inferiores se consideran faltos de madurez, impidiendo que el fruto madure adecuadamente en destino. El rango óptimo es 22% - 25%.</p>
                    </div>

                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                      <h4 className="font-bold text-emerald-400 mb-1">2. Tolerancia de Defectos Visuales</h4>
                      <p className="text-slate-400">Los lotes con más del 10% de frutos afectados por trips, rozaduras severas o manchas fúngicas son descartados para evitar penalizaciones fitosanitarias de importación en la Unión Europea o EE.UU.</p>
                    </div>

                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                      <h4 className="font-bold text-emerald-400 mb-1">3. Calibres</h4>
                      <p className="text-slate-400">Los calibres más comerciales y rentables van del 16 al 22. Calibres extremadamente pequeños (como calibre 26) tienen menor demanda y se recomiendan para mercado nacional o industrial.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TABS 3: MONITOREO CADENA DE FRÍO */}
          {activeTab === 'frio' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Supervisión de Cadena de Frío</h2>
                  <p className="text-sm text-slate-400">Monitoreo continuo en ruta marítima de contenedores reefer.</p>
                </div>
                <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
                  ID Contenedor: <strong className="text-emerald-400">MSC-HASS-098</strong>
                </div>
              </div>

              {/* TELEMETRÍA EN DETALLE */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* DETALLE GRÁFICO / ANALÍTICO */}
                <div className="lg:col-span-2 bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-base">Sensores en Contenedor</h3>
                    <span className="text-[11px] text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg">Transmisión Satelital Activa</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                      <p className="text-xs text-slate-400 mb-1">Sensor Termo-1</p>
                      <p className="text-2xl font-black text-slate-100">{temperatura}°C</p>
                      <p className="text-[10px] text-emerald-400 mt-1">✓ Entrada de Aire</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                      <p className="text-xs text-slate-400 mb-1">Sensor Termo-2</p>
                      <p className="text-2xl font-black text-slate-100">{(temperatura + 0.3).toFixed(1)}°C</p>
                      <p className="text-[10px] text-emerald-400 mt-1">✓ Retorno de Aire</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                      <p className="text-xs text-slate-400 mb-1">Concentración CO2</p>
                      <p className="text-2xl font-black text-slate-100">8.2%</p>
                      <p className="text-[10px] text-purple-400 mt-1">Atmósfera Controlada</p>
                    </div>
                  </div>

                  {/* REPRESENTACIÓN GRÁFICA DEL DAÑO POR TEMPERATURA */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Análisis Predictivo de Vida Útil</h4>
                    <div className="flex justify-between items-center text-xs">
                      <span>Maduración en Tránsito:</span>
                      <span className={`font-bold ${tempFalla ? 'text-red-400' : 'text-emerald-400'}`}>
                        {tempFalla ? 'Acelerada (Riesgo Alto de Sobre-maduración)' : 'Controlada (Llegada Óptima)'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span>Días Estimados para Venta (Shelf-Life):</span>
                      <span className="font-bold">{tempFalla ? '4 a 6 días' : '14 a 18 días'}</span>
                    </div>
                  </div>
                </div>

                {/* HISTORIAL DE LOGÍSTICA DE FRÍO */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-base">Parámetros de Atmósfera Controlada</h3>
                  <p className="text-xs text-slate-400">La tecnología de Atmósfera Controlada (CA) complementa la cadena de frío inyectando nitrógeno y regulando gases.</p>

                  <ul className="space-y-3 text-xs text-slate-300">
                    <li className="flex justify-between py-2 border-b border-slate-850">
                      <span className="text-slate-400">Nivel de Oxígeno (O2)</span>
                      <strong className="text-emerald-400">2.0% - 5.0%</strong>
                    </li>
                    <li className="flex justify-between py-2 border-b border-slate-850">
                      <span className="text-slate-400">Dióxido de Carbono (CO2)</span>
                      <strong className="text-emerald-400">3.0% - 10.0%</strong>
                    </li>
                    <li className="flex justify-between py-2 border-b border-slate-850">
                      <span className="text-slate-400">Humedad en Tránsito</span>
                      <strong className="text-emerald-400">85% - 90%</strong>
                    </li>
                    <li className="flex justify-between py-2">
                      <span className="text-slate-400">Rango Seguro Temp.</span>
                      <strong className="text-emerald-400">4.4°C - 5.5°C</strong>
                    </li>
                  </ul>
                </div>

              </div>
            </div>
          )}

          {/* TABS 4: TRAZABILIDAD Y DOCUMENTACIÓN */}
          {activeTab === 'documentos' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Trazabilidad & Gestión Documental</h2>
                <p className="text-sm text-slate-400">Supervisión en tiempo real de requerimientos globales y fitosanitarios obligatorios.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* LISTA DE CONTROL DOCUMENTAL */}
                <div className="lg:col-span-2 bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Icons.Documents />
                    Checklist de Exportación Palta Hass
                  </h3>
                  <p className="text-xs text-slate-400">Haz clic en cada estado documental para actualizar o auditar su progreso con la agencia de aduanas.</p>

                  <div className="space-y-3">
                    {documentos.map(doc => (
                      <div 
                        key={doc.id}
                        onClick={() => toggleDocumento(doc.id)}
                        className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800 hover:border-emerald-800 transition-all cursor-pointer"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-200">{doc.nombre}</p>
                          <p className="text-[10px] text-slate-500">Requerido por mercados internacionales</p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          doc.estado === 'Completado' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          {doc.estado}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* INFOGRAFÍA DE TRAZABILIDAD (DESDE FUNDO A DESTINO) */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-4 text-xs">
                  <h3 className="font-bold text-base">Línea de Trazabilidad Integral</h3>
                  <p className="text-slate-400 mb-4">Cada palta Hass cuenta con un código QR de trazabilidad que almacena la procedencia del lote.</p>

                  <div className="space-y-4 relative pl-4 border-l border-slate-800">
                    <div className="relative">
                      <span className="absolute -left-6 top-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-4 border-slate-900"></span>
                      <h4 className="font-bold text-slate-200">1. Cosecha y Control de Fundo</h4>
                      <p className="text-slate-400 text-[11px]">Registro de agroquímicos autorizados, análisis de materia seca precosecha.</p>
                    </div>
                    <div className="relative">
                      <span className="absolute -left-6 top-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-4 border-slate-900"></span>
                      <h4 className="font-bold text-slate-200">2. Planta de Empaque (Packing)</h4>
                      <p className="text-slate-400 text-[11px]">Lavado, descarte de fruta defectuosa, calibración electrónica y paletizado.</p>
                    </div>
                    <div className="relative">
                      <span className="absolute -left-6 top-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-4 border-slate-900"></span>
                      <h4 className="font-bold text-slate-200">3. Certificación SENASA</h4>
                      <p className="text-slate-400 text-[11px]">Inspección física en planta y emisión del certificado libre de plagas cuarentenarias.</p>
                    </div>
                    <div className="relative">
                      <span className="absolute -left-6 top-0 w-3.5 h-3.5 rounded-full bg-slate-700 border-4 border-slate-900"></span>
                      <h4 className="font-bold text-slate-400">4. Estiba & Puerto (Contenedor Reefer)</h4>
                      <p className="text-slate-400 text-[11px] text-slate-500">Consolidación en contenedor con atmósfera controlada.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TABS 5: CHATBOT / ASISTENTE INTELIGENTE */}
          {activeTab === 'chat' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Conversar con AVOMANAGER IA</h2>
                <p className="text-sm text-slate-400">Consulta datos operativos, pronósticos y optimizaciones mediante nuestro agente cognitivo.</p>
              </div>

              {/* CONTENEDOR DE CHAT */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-2xl flex flex-col h-[500px]">
                
                {/* Historial de Mensajes */}
                <div className="flex-1 p-5 overflow-y-auto space-y-4">
                  {chatLog.map((chat, idx) => (
                    <div key={idx} className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-lg p-3.5 rounded-2xl text-xs leading-relaxed ${
                        chat.sender === 'user' 
                          ? 'bg-emerald-600 text-slate-950 font-semibold rounded-tr-none' 
                          : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-none'
                      }`}>
                        {chat.message}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Entrada de Mensajes */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-800 flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Escribe tu consulta (Ej: Materia Seca mínima, Temperatura ideal, etc...)" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500 text-slate-100"
                  />
                  <button 
                    type="submit" 
                    className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold px-5 py-3 rounded-xl text-xs transition-all flex items-center gap-1.5"
                  >
                    <span>Enviar</span>
                    <svg className="w-3.5 h-3.5 transform rotate-90" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                    </svg>
                  </button>
                </form>
              </div>

              {/* Sugerencias de Consultas */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="text-slate-400 font-medium py-1">Consultas rápidas sugeridas:</span>
                <button 
                  onClick={() => setChatInput('¿Cuál es el porcentaje mínimo de materia seca para cosecha?')} 
                  className="bg-slate-900 border border-slate-800 hover:border-emerald-800 px-3 py-1 rounded-full text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  "Materia seca mínima"
                </button>
                <button 
                  onClick={() => setChatInput('¿A qué temperatura debe viajar el contenedor reefer de palta?')} 
                  className="bg-slate-900 border border-slate-800 hover:border-emerald-800 px-3 py-1 rounded-full text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  "Temperatura ideal de frío"
                </button>
                <button 
                  onClick={() => setChatInput('¿Qué pasa si los defectos del lote superan el 10%?')} 
                  className="bg-slate-900 border border-slate-800 hover:border-emerald-800 px-3 py-1 rounded-full text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  "Exceso de defectos"
                </button>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* PIE DE PÁGINA */}
      <footer className="bg-slate-950 border-t border-slate-900/60 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-500">
        <div>
          © 2026 AVOMANAGER IA. Todos los derechos reservados.
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-emerald-400 transition-colors">Términos del Servicio</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Normativa Fitosanitaria SENASA</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Soporte Técnico</a>
        </div>
      </footer>

    </div>
  );
}