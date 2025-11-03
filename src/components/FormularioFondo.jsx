import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDocentes, getCarreras } from '../api';
import axios from 'axios';

function FormularioFondo() {
  const navigate = useNavigate();
  const [docentes, setDocentes] = useState([]);
  const [carreras, setCarreras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    docente: '',
    carrera: '',
    gestion: new Date().getFullYear(),
    asignatura: '',
    estado: 'borrador',
  });

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [docentesRes, carrerasRes] = await Promise.all([
        getDocentes(),
        getCarreras()
      ]);
      
      setDocentes(docentesRes.data.results || docentesRes.data);
      setCarreras(carrerasRes.data.results || carrerasRes.data);
    } catch (err) {
      console.error('Error al cargar datos:', err);
      setError('Error al cargar los datos iniciales');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      await axios.post('http://127.0.0.1:8000/api/fondos-tiempo/', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });

      alert('Fondo de tiempo creado exitosamente');
      navigate('/');
      
    } catch (err) {
      console.error('Error:', err);
      setError('Error al crear el fondo de tiempo. Verifica los datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <div className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="text-uab-blue-600 hover:text-uab-blue-800 font-medium flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a la lista
        </button>
      </div>

      <div className="bg-white shadow-xl rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Crear Nuevo Fondo de Tiempo
        </h1>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Docente */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Docente <span className="text-red-500">*</span>
            </label>
            <select
              name="docente"
              value={formData.docente}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-uab-blue-500 focus:border-transparent"
            >
              <option value="">Seleccione un docente</option>
              {docentes.map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.nombres} {doc.apellido_paterno} {doc.apellido_materno}
                </option>
              ))}
            </select>
          </div>

          {/* Carrera */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Carrera <span className="text-red-500">*</span>
            </label>
            <select
              name="carrera"
              value={formData.carrera}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-uab-blue-500 focus:border-transparent"
            >
              <option value="">Seleccione una carrera</option>
              {carreras.map(carrera => (
                <option key={carrera.id} value={carrera.id}>
                  {carrera.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Gestión */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Gestión (Año) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="gestion"
              value={formData.gestion}
              onChange={handleChange}
              required
              min="2020"
              max="2100"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-uab-blue-500 focus:border-transparent"
            />
          </div>

          {/* Asignatura */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Asignatura <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="asignatura"
              value={formData.asignatura}
              onChange={handleChange}
              required
              placeholder="Ej: Programación Web, Álgebra II, etc."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-uab-blue-500 focus:border-transparent"
            />
          </div>

          {/* Estado */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Estado
            </label>
            <select
              name="estado"
              value={formData.estado}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-uab-blue-500 focus:border-transparent"
            >
              <option value="borrador">Borrador</option>
              <option value="revision">En Revisión</option>
              <option value="validado">Validado</option>
              <option value="aprobado">Aprobado</option>
            </select>
          </div>

          {/* Botones */}
          <div className="flex gap-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold transition duration-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 px-6 py-3 rounded-lg text-white font-semibold transition duration-200 ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-uab-blue-600 to-uab-blue-700 hover:from-uab-blue-700 hover:to-uab-blue-800'
              }`}
            >
              {loading ? 'Guardando...' : 'Crear Fondo de Tiempo'}
            </button>
          </div>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>Nota:</strong> Después de crear el fondo de tiempo, podrás agregar las categorías y actividades desde la vista de detalle.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FormularioFondo;