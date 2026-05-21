export function CurrentWeather({ data }) {
  const { name, main, weather } = data;
  const temperature = Math.round(main.temp);
  const description = weather[0].description;
  const iconCode = weather[0].icon;

  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  return (
    <div className="current-weather-card">
      <div className="weather-main-info">
        <h2>{name}</h2>
        <p className="weather-description">{description}</p>
      </div>
      
      <div className="weather-temp-display">
        <img src={iconUrl} alt={description} className="weather-icon" />
        <span className="temperature-number">{temperature}°C</span>
      </div>
    </div>
  );
}