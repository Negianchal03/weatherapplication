import React from 'react'

function WeatherCard({ data }) {
  if (!data) return null

  return (
    <div className="mt-4">
      <div
        className="
          w-80 p-6 rounded-2xl
          text-white shadow-2xl
          transition-all duration-500 ease-out
          bg-gradient-to-br
          from-[#ff758c]
          via-[#ff7eb3]
          to-[#ffb347]
        "
      >
        {/* Date & Time */}
        <p className="text-center text-xs opacity-80 mb-1">
          {new Date().toLocaleString()}
        </p>

        {/* Weather Icon */}
        <img
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          alt="weather icon"
          className="mx-auto"
        />

        {/* City */}
        <h2 className="text-xl font-semibold text-center mb-1">
          📍 {data.name}, {data.sys.country}
        </h2>

        {/* Condition */}
        <p className="text-center text-sm opacity-90 mb-4 capitalize">
          {data.weather[0].description}
        </p>

        {/* Temperature */}
        <p className="text-5xl font-bold text-center mb-4">
          {Math.round(data.main.temp)}°
        </p>

        {/* Min / Max */}
        <div className="flex justify-between text-sm mb-4">
          <p>⬆ Max: {Math.round(data.main.temp_max)}°</p>
          <p>⬇ Min: {Math.round(data.main.temp_min)}°</p>
        </div>

        {/* Extra Info */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="text-center">
            <p className="opacity-80">Feels Like</p>
            <p className="font-semibold">
              {Math.round(data.main.feels_like)}°
            </p>
          </div>

          <div className="text-center">
            <p className="opacity-80">Wind</p>
            <p className="font-semibold">
              {data.wind.speed} km/h
            </p>
          </div>

          <div className="text-center">
            <p className="opacity-80">Humidity</p>
            <p className="font-semibold">
              {data.main.humidity}%
            </p>
          </div>

          <div className="text-center">
            <p className="opacity-80">Clouds</p>
            <p className="font-semibold">
              {data.clouds.all}%
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
