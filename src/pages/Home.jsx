import { useState } from "react"
import { useNavigate } from "react-router-dom"
import WeatherCard from "../components/WeatherCard"

function Home() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  function fetchWeather() {
    if (!city.trim()) return

    setIsLoading(true)
    setErrorMessage("")
    setWeather(null)

    fetch(
      "https://api.openweathermap.org/data/2.5/weather?q=" +
        encodeURIComponent(city) +
        "&appid=" +
        API_KEY +
        "&units=metric&lang=it"
    )
      .then((response) => {
        if (!response.ok) throw new Error("Città non trovata")
        return response.json()
      })
      .then((data) => {
        const main = data.weather[0].main.toLowerCase()
        setWeather({ ...data, weatherType: main })
      })
      .catch((error) => {
        setErrorMessage(error.message)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  function handleSubmit(event) {
    event.preventDefault()
    fetchWeather()
  }

  function goToDetails() {
    if (weather && weather.name) {
      navigate("/details/" + weather.name)
    }
  }

  return (
    <div className="container home-page">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <form onSubmit={handleSubmit} className="search-bar mt-5">
            <div className="input-group input-group-lg">
              <span className="input-group-text search-icon">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Inserisci una città (es. Milan,IT)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button className="btn btn-search" type="submit">
                Cerca
              </button>
            </div>
          </form>

          {isLoading && (
            <p className="text-center text-white mt-4">Caricamento...</p>
          )}

          {errorMessage && (
            <p className="text-center text-warning mt-4">{errorMessage}</p>
          )}

          {weather && (
            <div className="mt-4">
              <WeatherCard data={weather} />
              <button
                className="btn btn-outline-light w-100 mt-3"
                onClick={goToDetails}
              >
                Vai ai dettagli (5 giorni)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home
