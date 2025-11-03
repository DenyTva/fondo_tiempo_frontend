import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { compararFondos, getDocentes } from '../api';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

function Comparador() {
  const [docentes, setDocentes] = useState([]);
  const [docenteSeleccionado, setDocenteSeleccionado] = useState('1');
  const [gestion1, setGestion1] = useState('2023');
  const [gestion2, setGestion2] = useState('2024');
  const [fondos, setFondos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarDocentes();
  }, []);

  const cargarDocentes = async () => {
    try {
      const response = await getDocentes();
      setDocentes(response.data.results || response.data);
    } catch (err) {
      console.error('Error al cargar docentes:', err);
    }
  };

  const comparar = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await compararFondos(docenteSeleccionado, gestion1, gestion2);
      setFondos(response.data);
      setLoading(false);
    } catch (err) {
      setError('Error al comparar fondos');
      setLoading(false);
      console.error(err);
    }
  };

  const prepararDatosGrafico = (fondo) => {
    return fondo.categorias
      .filter(cat => cat.total_horas > 0)
      .map(cat => ({
        name: cat.tipo_display,
        value: parseFloat(cat.total_horas),
        porcentaje: parseFloat(cat.porcentaje)
      }));
  };

  return (
    <div className="container mx-auto p-6">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
        ← Volver a la lista
      </Link>

      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Comparador de Fondos de Tiempo
      </h1>

      {/* Filtros */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Docente
            </label>
            <select
              value={docenteSeleccionado}
              onChange={(e) => setDocenteSeleccionado(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {docentes.map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.nombres} {doc.apellido_paterno}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gestión 1
            </label>
            <input
              type="number"
              value={gestion1}
              onChange={(e) => setGestion1(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gestión 2
            </label>
            <input
              type="number"
              value={gestion2}
              onChange={(e) => setGestion2(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={comparar}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
            >
              Comparar
            </button>
          </div>
        </div>
      </div>

      {/* Resultados */}
      {loading && <div className="text-center p-8">Cargando...</div>}
      {error && <div className="text-red-500 text-center p-8">{error}</div>}

      {fondos.length === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {fondos.map((fondo) => {
            const datosGrafico = prepararDatosGrafico(fondo);
            
            return (
              <div key={fondo.id} className="bg-white shadow-md rounded-lg p-6">
                <div className="mb-4">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Gestión {fondo.gestion}
                  </h2>
                  <p className="text-gray-600">{fondo.asignatura}</p>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                    fondo.estado === 'validado' ? 'bg-green-100 text-green-800' : 
                    fondo.estado === 'aprobado' ? 'bg-blue-100 text-blue-800' : 
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {fondo.estado}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-4 bg-blue-50 rounded">
                    <div className="text-sm text-gray-600">Horas Efectivas</div>
                    <div className="text-2xl font-bold text-blue-600">{fondo.horas_efectivas}h</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded">
                    <div className="text-sm text-gray-600">Total Asignado</div>
                    <div className="text-2xl font-bold text-green-600">{fondo.total_asignado}h</div>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={datosGrafico}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ porcentaje }) => `${porcentaje}%`}
                    >
                      {datosGrafico.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}h`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>

                <div className="mt-4 space-y-2">
                  {fondo.categorias.filter(cat => cat.total_horas > 0).map((cat, idx) => (
                    <div key={cat.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-sm font-medium" style={{ color: COLORS[idx % COLORS.length] }}>
                        {cat.tipo_display}
                      </span>
                      <span className="text-sm font-bold">
                        {cat.total_horas}h ({cat.porcentaje}%)
                      </span>
                    </div>
                  ))}
                </div>

                <Link 
                  to={`/fondo/${fondo.id}`}
                  className="block mt-4 text-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Ver detalle completo →
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {fondos.length === 0 && !loading && !error && (
        <div className="text-center p-8 text-gray-500">
          Selecciona un docente y dos gestiones para comparar
        </div>
      )}
    </div>
  );
}

export default Comparador;