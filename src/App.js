import React, { useState } from 'react'
import './App.css'

const weatherIcons = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
  default: '🌤️',
}

const App = () => {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submitHandler = e => {
    e.preventDefault()
    if (!city.trim()) return
    setLoading(true)
    setError('')
    setWeather(null)
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d885aa1d783fd13a55050afeef620fcb`)
      .then(res => res.json())
      .then(data => {
        if (data.cod !== 200) {
          setError('City not found. Please try again.')
        } else {
          setWeather({
            city: data.name,
            country: data.sys.country,
            temp: Math.round(data.main.temp - 273.15),
            feelsLike: Math.round(data.main.feels_like - 273.15),
            humidity: data.main.humidity,
            wind: data.wind.speed,
            description: data.weather[0].description,
            main: data.weather[0].main,
          })
        }
        setLoading(false)
      })
      .catch(() => {
        setError('Something went wrong. Please try again.')
        setLoading(false)
      })
    setCity('')
  }

  const icon = weather ? (weatherIcons[weather.main] || weatherIcons.default) : null

  return (
    <div className="app-bg">
      <div className="card">
        <div className="card-header">
          <span className="globe">🌍</span>
          <h1>Weather</h1>
          <p>Real-time conditions, anywhere on Earth</p>
        </div>

        <div className="divider" />

        <form onSubmit={submitHandler} className="search-form">
          <div className="input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search city..."
              value={city}
              onChange={e => setCity(e.target.value)}
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Search'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {weather && (
          <div className="result fade-in">
            <span className="weather-icon">{icon}</span>
            <h2>{weather.city}, {weather.country}</h2>
            <p className="description">{weather.description}</p>
            <div className="temp">{weather.temp}°</div>

            <div className="stats">
              <div className="stat">
                <span className="stat-icon">🌡️</span>
                <span className="stat-label">Feels Like</span>
                <span className="stat-value">{weather.feelsLike}°C</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-icon">💧</span>
                <span className="stat-label">Humidity</span>
                <span className="stat-value">{weather.humidity}%</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-icon">💨</span>
                <span className="stat-label">Wind</span>
                <span className="stat-value">{weather.wind} m/s</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
