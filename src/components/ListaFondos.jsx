import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFondosTiempo } from '../api';

function ListaFondos() {
  const [fondos, setFondos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarFondos();
  }, []);

  const cargarFondos = async () => {
    try {
      const response = await getFondosTiempo();
      setFondos(response.data.results);
      setLoading(false);
    } catch (err) {
      setError('Error al cargar los fondos de tiempo');
      setLoading(false);
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-uab-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Cargando fondos de tiempo...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded inline-block">
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800">
          Fondos de Tiempo
        </h1>
        <span className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-full">
          {fondos.length} {fondos.length === 1 ? 'fondo' : 'fondos'} registrados
        </span>
      </div>

      {/* Botones de acción */}
      <div className="mb-6 flex flex-wrap gap-3">
        <Link 
          to="/nuevo-fondo"
          className="bg-gradient-to-r from-uab-blue-600 to-uab-blue-700 hover:from-uab-blue-700 hover:to-uab-blue-800 text-white font-medium py-2 px-4 rounded-md transition duration-200 shadow-md hover:shadow-lg text-sm"
        >
          + Crear Nuevo Fondo
        </Link>

        <Link 
          to="/comparar"
          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-medium py-2 px-4 rounded-md transition duration-200 shadow-md hover:shadow-lg text-sm"
        >
          Comparar Fondos
        </Link>
      </div>

      {/* Grid de fondos */}
      <div className="grid gap-6">
        {fondos.map((fondo) => (
          <div 
            key={fondo.id} 
            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-uab-blue-500 to-uab-blue-700 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {fondo.docente_nombre.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {fondo.docente_nombre}
                    </h2>
                    <p className="text-gray-600 text-sm">{fondo.carrera_nombre}</p>
                  </div>
                </div>
                
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    Gestión {fondo.gestion}
                  </span>
                  <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                    {fondo.asignatura}
                  </span>
                </div>
              </div>
              
              <div className="text-right ml-4">
                <div className="bg-gradient-to-br from-uab-blue-50 to-blue-100 rounded-lg p-4 mb-3">
                  <div className="text-3xl font-bold text-uab-blue-700">
                    {fondo.horas_efectivas}h
                  </div>
                  <div className="text-xs text-uab-blue-600 font-medium">Horas efectivas</div>
                </div>
                <span className={`inline-block px-4 py-2 rounded-full text-xs font-bold shadow-sm ${
                  fondo.estado === 'validado' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' : 
                  fondo.estado === 'aprobado' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' : 
                  'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
                }`}>
                  {fondo.estado.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600 font-medium">Progreso completado:</span>
                <span className="text-lg font-bold text-uab-blue-700">
                  {fondo.porcentaje_completado.toFixed(1)}%
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                <div 
                  className="bg-gradient-to-r from-uab-blue-500 to-uab-blue-700 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${fondo.porcentaje_completado}%` }}
                ></div>
              </div>

              <Link 
                to={`/fondo/${fondo.id}`}
                className="block w-full text-center bg-gradient-to-r from-uab-blue-600 to-uab-blue-700 hover:from-uab-blue-700 hover:to-uab-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
              >
                Ver Detalle Completo →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {fondos.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No hay fondos de tiempo registrados</h3>
          <p className="text-gray-500 mb-6">Comienza creando tu primer fondo de tiempo</p>
          <Link 
            to="/nuevo-fondo"
            className="inline-block bg-uab-blue-600 hover:bg-uab-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            Crear Primer Fondo
          </Link>
        </div>
      )}
    </div>
  );
}

export default ListaFondos;