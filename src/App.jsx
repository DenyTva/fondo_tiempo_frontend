import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './components/Login'
import ListaFondos from './components/ListaFondos'
import DetalleFondo from './components/DetalleFondo'
import Comparador from './components/Comparador'
import FormularioFondo from './components/FormularioFondo'
import './App.css'

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay usuario guardado
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('access_token');
    
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-uab-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      {!user ? (
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
          <Route path="/nuevo-fondo" element={<FormularioFondo />} />
        </Routes>
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
          {/* Header con gradiente institucional */}
          <header className="bg-gradient-to-r from-uab-blue-800 via-uab-blue-700 to-uab-blue-600 text-white shadow-xl">
            <div className="container mx-auto px-6 py-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight mb-2 animate-fade-in">
                    Sistema de Gestión del Fondo de Tiempo Docente
                  </h1>
                  <p className="text-blue-100 text-lg flex items-center gap-2">
                    <span className="inline-block w-2 h-2 bg-uab-gold-400 rounded-full animate-pulse"></span>
                    Universidad Autónoma del Beni "José Ballivián"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden md:block bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
                    <p className="text-sm text-blue-100">Bienvenido</p>
                    <p className="text-lg font-semibold">{user.first_name || user.username}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition duration-200 flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Salir
                  </button>
                </div>
              </div>
            </div>
          </header>

          <main className="pb-12">
            <Routes>
              <Route path="/" element={<ListaFondos />} />
              <Route path="/fondo/:id" element={<DetalleFondo />} />
              <Route path="/comparar" element={<Comparador />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Footer mejorado */}
          <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-8 mt-auto border-t-4 border-uab-gold-500">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                  <h3 className="font-bold text-lg mb-2 text-uab-gold-400">UAB-JB</h3>
                  <p className="text-gray-400 text-sm">
                    Universidad Autónoma del Beni<br/>
                    "José Ballivián"
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-uab-gold-400">Contacto</h3>
                  <p className="text-gray-400 text-sm">
                    Trinidad, Beni - Bolivia<br/>
                    sistemas@uabjb.edu.bo
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-uab-gold-400">Sistema</h3>
                  <p className="text-gray-400 text-sm">
                    Gestión de Fondos de Tiempo<br/>
                    Versión 1.0 - 2024
                  </p>
                </div>
              </div>
              <div className="border-t border-gray-700 mt-6 pt-6 text-center text-gray-400 text-sm">
                © 2024 Carrera de Ingeniería de Sistemas - UAB-JB. Todos los derechos reservados.
              </div>
            </div>
          </footer>
        </div>
      )}
    </Router>
  )
}

export default App