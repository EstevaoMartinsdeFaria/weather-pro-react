import axios from "axios";

// Instancia centralzada do Axios
const api = axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5'
});

// Chave APi
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
console.log(API_KEY);

// Buscar o clima atual da cidade
export const getCurrentWeather = async (city) => {
    try {
        const response = await api.get('/weather', {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
                lang: 'pt_br'
            }
        });
        return response.data;
    }   catch (error) {
        throw error;
    }
};

// Serviço para buscar a previsão dos próximos 5 dias
export const getForecast = async (city) => {
  try {
    const response = await api.get('/forecast', {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'pt_br'
      }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};