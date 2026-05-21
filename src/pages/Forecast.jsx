import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { getForecast } from '../services/api';
import { ForecastCard } from '../components/ForecastCard';

export function Forecast() {
  const { city } = useParams();

  const [forecastList, setForecastList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForecastData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await getForecast(city);
        
        const dailyData = data.list.filter((item) => item.dt_txt.includes('12:00:00'));
        
        setForecastList(dailyData);
      } catch (err) {
        setError('Não foi possível carregar a previsão para os próximos dias.');
      } finally {
        setLoading(false);
      }
    };

    fetchForecastData();
  }, [city]);

  return (
    <div className="forecast-container">
      <header className="forecast-header">
        <Link to="/" className="back-link">
          <FiArrowLeft /> Voltar para o início
        </Link>
        <h1>Previsão para 5 Dias</h1>
        <h2>{city}</h2>
      </header>

      {loading && <div className="loading-spinner">Processando dados meteorológicos...</div>}

      {error && <div className="error-message">⚠️ {error}</div>}

      {!loading && !error && (
        <div className="forecast-grid">
          {forecastList.map((day) => (
            <ForecastCard key={day.dt} dayData={day} />
          ))}
        </div>
      )}
    </div>
  );
}