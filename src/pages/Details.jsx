import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import ForecastCard from "../components/ForecastCard"

function Details() {
  const { city } = useParams()
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  const [forecastList, setForecastList] = useState([])
  const [errorMessage, setErrorMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    setErrorMessage("")

    async function fetchForecast() {
      try {
        const response = await fetch(
          "https://api.openweathermap.org/data/2.5/forecast?q=" +
            encodeURIComponent(city) +
            "&appid=" +
            API_KEY +
            "&units=metric&lang=it"
        )

        if (!response.ok)
          throw new Error("Errore nel recupero delle previsioni")

        const data = await response.json()

        // un valore ogni 3 ore → 8 valori al giorno
        const daily = data.list.filter((_, index) => index % 8 === 0)

        // aggiungo il tipo meteo
        const enriched = daily.slice(0, 5).map((item) => ({
          ...item,
          weatherType: item.weather[0].main.toLowerCase(),
        }))

        setForecastList(enriched)
      } catch (error) {
        setErrorMessage(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchForecast()
  }, [city, API_KEY])

  return (
    <div className="container home-page">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6 mt-4">
          <h1 className="details-page-title mb-1">Previsioni per {city}</h1>
          <p className="details-subtitle mb-4">Meteo dei prossimi 5 giorni</p>

          {isLoading && (
            <p className="text-center text-white">Caricamento...</p>
          )}

          {errorMessage && (
            <p className="text-center text-warning">{errorMessage}</p>
          )}

          {forecastList.length > 0 && (
            <div className="mt-3">
              {forecastList.map((item) => (
                <ForecastCard key={item.dt} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Details
