function WeatherCard({ data }) {
  const type = data.weatherType

  const iconCode = data.weather[0].icon
  const iconUrl = "https://openweathermap.org/img/wn/" + iconCode + "@4x.png"

  const main = data.weather[0].main
  const description = data.weather[0].description

  let umbrellaText = "Puoi lasciare l'ombrello a casa."
  if (["Rain", "Drizzle", "Thunderstorm"].includes(main)) {
    umbrellaText = "Meglio portare l'ombrello!"
  }

  return (
    <div className={"weather-card p-4 text-white weather-" + type}>
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="city-name mb-1">{data.name}</h2>
          <div className="country-code">{data.sys.country}</div>
          <div className="temperature-display">
            {Math.round(data.main.temp)}°
          </div>
          <div className="description text-capitalize">{description}</div>
        </div>

        <div className="text-center">
          <img src={iconUrl} alt={description} className="weather-icon" />
        </div>
      </div>

      <div className="row mt-4 small">
        <div className="col-6">
          <div>Min: {Math.round(data.main.temp_min)}°</div>
          <div>Max: {Math.round(data.main.temp_max)}°</div>
        </div>
        <div className="col-6">
          <div>Umidità: {data.main.humidity}%</div>
          <div>Vento: {Math.round(data.wind.speed)} m/s</div>
        </div>
      </div>

      <div className="mt-3 umbrella-text">
        <i className="bi bi-umbrella-fill me-2"></i>
        {umbrellaText}
      </div>
    </div>
  )
}

export default WeatherCard
