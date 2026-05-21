export function ForecastCard({ dayData }) {
  // 1. Tratamento da data para exibir o dia da semana em português
  const dateOptions = { weekday: 'long', day: 'numeric', month: 'short' };
  const formattedDate = new Date(dayData.dt_txt).toLocaleDateString('pt-BR', dateOptions);

  const tempMax = Math.round(dayData.main.temp_max);
  const tempMin = Math.round(dayData.main.temp_min);
  const description = dayData.weather[0].description;
  const iconCode = dayData.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <div className="forecast-card">
      <h3 className="forecast-date">{formattedDate}</h3>
      
      <img src={iconUrl} alt={description} className="forecast-icon" />
      <p className="forecast-desc">{description}</p>
      
      <div className="forecast-temps">
        <span className="temp-max">⬆️ {tempMax}°C</span>
        <span className="temp-min">⬇️ {tempMin}°C</span>
      </div>
    </div>
  );
}