function ForecastCard({ item }) {
  const date = new Date(item.dt * 1000)

  const dayName = date.toLocaleDateString("it-IT", {
    weekday: "long",
  })
  const dayNumber = date.toLocaleDateString("it-IT", {
    day: "2-digit",
    month: "2-digit",
  })

  const iconCode = item.weather[0].icon
  const iconUrl = "https://openweathermap.org/img/wn/" + iconCode + "@2x.png"

  // tipologia meteo per colore card
  const type = item.weather[0].main.toLowerCase()

  return (
    <div className={"forecast-card p-3 mb-3 text-white weather-" + type}>
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <div className="small text-uppercase">{dayName}</div>
          <div className="small">{dayNumber}</div>
          <div className="fw-semibold mt-1">
            {Math.round(item.main.temp_min)}° / {Math.round(item.main.temp_max)}
            °
          </div>
          <div className="small text-capitalize">
            {item.weather[0].description}
          </div>
        </div>

        <div>
          <img src={iconUrl} alt={item.weather[0].description} />
        </div>
      </div>
    </div>
  )
}

export default ForecastCard 
