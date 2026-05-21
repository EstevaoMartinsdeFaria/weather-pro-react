import { FiWind, FiDroplet, FiTrendingUp } from 'react-icons/fi';

export function WeatherStats({ data }) {
  const { main, wind } = data;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <FiDroplet className="stat-icon droplet" />
        <div className="stat-info">
          <span className="stat-label">Umidade</span>
          <span className="stat-value">{main.humidity}%</span>
        </div>
      </div>

      <div className="stat-card">
        <FiWind className="stat-icon wind" />
        <div className="stat-info">
          <span className="stat-label">Vento</span>
          <span className="stat-value">{Math.round(wind.speed * 3.6)} km/h</span>
        </div>
      </div>

      <div className="stat-card">
        <FiTrendingUp className="stat-icon thermal" />
        <div className="stat-info">
          <span className="stat-label">Sensação</span>
          <span className="stat-value">{Math.round(main.feels_like)}°C</span>
        </div>
      </div>
    </div>
  );
}