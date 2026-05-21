import { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { CurrentWeather } from '../components/CurrentWeather';
import { WeatherStats } from '../components/WeatherStats';
import { getCurrentWeather } from '../services/api';
import { Link } from 'react-router-dom';

export function Home() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearchCity = async (cityName) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const data = await getCurrentWeather(cityName);
      setWeatherData(data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('Cidade não encontrada. Verifique a grafia!');
      } else {
        setError('Ops! Ocorreu um erro ao buscar os dados. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>WeatherPro</h1>
        <p>Descubra o clima em tempo real com precisão de ponta.</p>
      </header>
      
      <SearchBar onSearch={handleSearchCity} />

      {loading && <div className="loading-spinner">Buscando informações meteorológicas...</div>}

      {error && <div className="error-message">⚠️ {error}</div>}

      {weatherData && (
        <main className="weather-dashboard-content">
          <CurrentWeather data={weatherData} />
          <WeatherStats data={weatherData} />
          <Link to={`/forecast/${weatherData.name}`} className="forecast-link-btn">Ver Previsão para os Próximos 5 Dias</Link>
        </main>
      )}
    </div>
  );
}