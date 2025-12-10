import React, { useEffect, useState } from "react";

export default function WeatherClock() {
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    setInterval(() => setTime(new Date()), 1000);

    fetch(
      `https://api.weatherapi.com/v1/current.json?key=YOUR_KEY&q=London`
    )
      .then(res => res.json())
      .then(data => setWeather(data.current));
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        fontFamily: "monospace",
        fontSize: 40,
        padding: 40,
        background: "#eef"
      }}
    >
      <div>{time.toLocaleTimeString()}</div>
      <div>{time.toLocaleDateString()}</div>
      {weather && (
        <div>Temp: {weather.temp_c}°C | {weather.condition.text}</div>
      )}
    </div>
  );
}
