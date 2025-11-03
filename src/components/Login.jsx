import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/token/', {
        username,
        password,
      });

      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);

      const userResponse = await axios.get('http://127.0.0.1:8000/api/usuario/', {
        headers: {
          Authorization: `Bearer ${response.data.access}`,
        },
      });

      localStorage.setItem('user', JSON.stringify(userResponse.data));
      
      onLogin(userResponse.data);
      navigate('/');
      
    } catch (err) {
      setError('Usuario o contraseña incorrectos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500 relative overflow-hidden ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' 
        : 'bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100'
    }`}>
      {/* Patrón de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${darkMode ? 'white' : 'rgb(59, 130, 246)'} 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Card Principal con Glassmorphism */}
      <div className={`w-full max-w-md transition-all duration-500 ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        
        {/* Logo y Título */}
        <div className="text-center mb-8 animate-fade-in">
          <div className={`w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300 ${
            darkMode
              ? 'bg-gradient-to-br from-blue-600 to-purple-600'
              : 'bg-gradient-to-br from-uab-blue-600 to-uab-blue-800'
          }`}>
            <span className="text-4xl font-bold text-white">UAB</span>
          </div>
          
          <h1 className={`text-3xl font-bold mb-2 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Bienvenido
          </h1>
          <p className={`text-sm ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Sistema de Gestión del Fondo de Tiempo Docente
          </p>
          <p className={`text-xs mt-1 ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Universidad Autónoma del Beni "José Ballivián"
          </p>
        </div>

        {/* Card con Glassmorphism */}
        <div className={`backdrop-blur-xl rounded-3xl shadow-2xl p-8 border transition-all duration-500 ${
          darkMode
            ? 'bg-white/10 border-white/20'
            : 'bg-white/80 border-white/40'
        }`}>
          
          {/* Error */}
          {error && (
            <div className={`mb-6 p-4 rounded-xl animate-slide-up ${
              darkMode
                ? 'bg-red-500/20 border border-red-500/50 text-red-200'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}>
              <div className="flex items-center gap-2">
                <span className="text-xl">⚠️</span>
                <p className="text-sm font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Usuario */}
            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}>
                Usuario
              </label>
              <div className="relative group">
                <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  <span className="text-lg">👤</span>
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={`block w-full pl-12 pr-4 py-3.5 rounded-xl transition-all duration-200 ${
                    darkMode
                      ? 'bg-white/10 border-white/20 text-white placeholder-gray-400 focus:bg-white/20 focus:border-blue-400'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-uab-blue-500'
                  } border-2 focus:ring-2 focus:ring-blue-500/20 focus:outline-none`}
                  placeholder="Ingrese su usuario"
                />
              </div>
            </div>

            {/* Contraseña */}
            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}>
                Contraseña
              </label>
              <div className="relative group">
                <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  <span className="text-lg">🔒</span>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`block w-full pl-12 pr-4 py-3.5 rounded-xl transition-all duration-200 ${
                    darkMode
                      ? 'bg-white/10 border-white/20 text-white placeholder-gray-400 focus:bg-white/20 focus:border-blue-400'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-uab-blue-500'
                  } border-2 focus:ring-2 focus:ring-blue-500/20 focus:outline-none`}
                  placeholder="Ingrese su contraseña"
                />
              </div>
            </div>

            {/* Botón */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-xl font-semibold shadow-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : darkMode
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-blue-500/50'
                    : 'bg-gradient-to-r from-uab-blue-600 to-uab-blue-700 hover:from-uab-blue-700 hover:to-uab-blue-800 text-white shadow-uab-blue-500/50'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Iniciando sesión...
                </span>
              ) : (
                'Iniciar Sesión'
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className={`text-center text-xs mt-6 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          © 2024 UAB-JB - Carrera de Ingeniería de Sistemas
        </p>
      </div>

      {/* Círculos decorativos animados */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-20 animate-pulse ${
          darkMode ? 'bg-blue-500' : 'bg-uab-blue-400'
        }`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-20 animate-pulse ${
          darkMode ? 'bg-purple-500' : 'bg-purple-400'
        }`} style={{ animationDelay: '1s' }}></div>
      </div>
    </div>
  );
}

export default Login;