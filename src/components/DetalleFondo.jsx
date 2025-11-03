import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getFondoTiempoDetalle } from '../api';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

function DetalleFondo() {
  const { id } = useParams();
  const [fondo, setFondo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarDetalle();
  }, [id]);

  const cargarDetalle = async () => {
    try {
      const response = await getFondoTiempoDetalle(id);
      setFondo(response.data);
      setLoading(false);
    } catch (err) {
      setError('Error al cargar el detalle');
      setLoading(false);
      console.error(err);
    }
  };

  if (loading) return <div className="text-center p-8">Cargando...</div>;
  if (error) return <div className="text-red-500 text-center p-8">{error}</div>;
  if (!fondo) return null;

  // Preparar datos para el gráfico
  const datosGrafico = fondo.categorias
    .filter(cat => cat.total_horas > 0)
    .map(cat => ({
      name: cat.tipo_display,
      value: parseFloat(cat.total_horas),
      porcentaje: parseFloat(cat.porcentaje)
    }));

  return (
    <div className="container mx-auto p-6">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
        ← Volver a la lista
      </Link>

      {/* Encabezado */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {fondo.docente_nombre}
        </h1>
        <p className="text-xl text-gray-600">{fondo.carrera_nombre}</p>
        <div className="mt-4 flex gap-4 text-sm">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
            Gestión {fondo.gestion}
          </span>
          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
            {fondo.asignatura}
          </span>
          <span className={`px-3 py-1 rounded-full font-semibold ${
            fondo.estado === 'validado' ? 'bg-green-100 text-green-800' : 
            fondo.estado === 'aprobado' ? 'bg-blue-100 text-blue-800' : 
            'bg-gray-100 text-gray-800'
          }`}>
            {fondo.estado}
          </span>
        </div>
      </div>

      {/* Resumen de horas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-1">Horas Efectivas</div>
          <div className="text-3xl font-bold text-blue-600">{fondo.horas_efectivas}h</div>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-1">Total Asignado</div>
          <div className="text-3xl font-bold text-green-600">{fondo.total_asignado}h</div>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-1">Disponibles</div>
          <div className="text-3xl font-bold text-gray-600">{fondo.horas_disponibles.toFixed(0)}h</div>
        </div>
      </div>

      {/* Gráfico de distribución */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Distribución de Horas por Función
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={datosGrafico}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, porcentaje }) => `${name}: ${porcentaje}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {datosGrafico.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}h`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Categorías y actividades */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Actividades por Categoría
        </h2>

        {fondo.categorias.map((categoria, idx) => (
          <div key={categoria.id} className="bg-white shadow-md rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {categoria.tipo_display}
              </h3>
              <div className="text-right">
                <div className="text-2xl font-bold" style={{ color: COLORS[idx % COLORS.length] }}>
                  {categoria.total_horas}h
                </div>
                <div className="text-sm text-gray-500">{categoria.porcentaje}%</div>
              </div>
            </div>

            {categoria.actividades.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Actividad
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Hrs/Semana
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Hrs/Año
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Evidencias
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {categoria.actividades.map((actividad) => (
                      <tr key={actividad.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {actividad.detalle}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {actividad.horas_semana}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                          {actividad.horas_año}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {actividad.evidencias || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 italic">Sin actividades registradas</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DetalleFondo;