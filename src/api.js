import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getFondosTiempo = () => api.get('/fondos-tiempo/');
export const getFondoTiempoDetalle = (id) => api.get(`/fondos-tiempo/${id}/`);
export const getDocentes = () => api.get('/docentes/');
export const getCarreras = () => api.get('/carreras/');
export const compararFondos = (docente, gestion1, gestion2) => 
  api.get(`/fondos-tiempo/comparar/?docente=${docente}&gestion1=${gestion1}&gestion2=${gestion2}`);

export default api;