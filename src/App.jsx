import { useRef, useState } from 'react'
import axios from 'axios'
import WeatherCard from './WeatherCard'

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const cityInput = useRef()

  const getWeather = async () => {
    try {
      const city = cityInput.current.value
      if (!city) return

      setError(false)

      const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=295d85be12b4c362282d5e321ab8b2df&units=metric`
      const res = await axios.get(API)

      setData(res.data)
    } catch (error) {
      setData(null)
      setError(true)
    }
  }

  return (
    <div
      className="
        min-h-screen flex flex-col items-center justify-center px-4
        bg-gradient-to-br from-pink-400 via-rose-400 to-orange-300
      "
    >
      {/* Title */}
      <h1 className="text-white text-3xl font-bold mb-6 flex items-center gap-2">
        🌤️ Weather App
      </h1>

      {/* Search */}
      <div className="flex mb-4 shadow-lg">
        <input
          ref={cityInput}
          type="text"
          placeholder="Enter city name"
          onKeyDown={(e) => e.key === 'Enter' && getWeather()}
          className="p-3 rounded-l-lg outline-none text-gray-700 w-56"
        />
        <button
          onClick={getWeather}
          className="
            px-6 rounded-r-lg font-semibold text-white
            bg-gradient-to-r from-pink-500 to-orange-400
            hover:opacity-90 transition
          "
        >
          Get
        </button>
      </div>

      {/* Error */}
      {error && (
        <p className="text-white text-lg mb-2">
          No city found
        </p>
      )}

      {/* Weather Card */}
      <WeatherCard data={data} />
    </div>
  )
}

export default App
