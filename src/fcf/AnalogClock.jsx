import React, { useState, useEffect } from "react";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState(null);

  const location = "London"; // change your city
  const apiKey = "5c728cfd1ea14fc6ad3162608251012"; // WeatherAPI key

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch weather once
  useEffect(() => {
    fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`)
      .then(res => res.json())
      .then(data => setWeather(data.current))
      .catch(err => console.log(err));
  }, []);

  // Binary digital sum
  const digitalSum = (num) => num.toString(2).split("").filter(b => b === "1").length;

  const colorFromSum = (sum) => {
    switch(sum) {
      case 1: return {r: 0, g: 0, b: 255};   // Blue
      case 2: return {r: 255, g: 0, b: 0};   // Red
      case 3: return {r: 0, g: 255, b: 0};   // Green
      default: return {r: 255, g: 255, b: 255}; // White
    }
  };

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hColor = colorFromSum(digitalSum(hours));
  const mColor = colorFromSum(digitalSum(minutes));
  const sColor = colorFromSum(digitalSum(seconds));

  // Mix RGB for background
  const r = Math.floor((hColor.r + mColor.r + sColor.r)/3);
  const g = Math.floor((hColor.g + mColor.g + sColor.g)/3);
  const b = Math.floor((hColor.b + mColor.b + sColor.b)/3);
  const bgColor = `rgb(${r}, ${g}, ${b})`;

  // Styles
  const container = {
    width: "100vw",
    height: "100vh",
    backgroundColor: bgColor,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    transition: "background-color 0.5s linear",
    fontFamily: "monospace",
    padding: "1rem",
    boxSizing: "border-box",
  };

  const mirrorPanel = {
    width: "90%",            // responsive width
    maxWidth: "800px",       // max width for large screens
    minWidth: "300px",       // min width for small screens
    padding: "2rem",         // padding in rem for scaling
    borderRadius: "2rem",
    background: "rgba(255,255,255,0.1)",
    boxShadow: "0 0 5rem rgba(0,0,0,0.6)",
    border: "0.2rem solid rgba(255,255,255,0.3)",
    textAlign: "center",
    color: "#fff",
    backdropFilter: "blur(8px)",
  };

  const clockStyle = {
    fontSize: "10vw",       // responsive font size
    fontWeight: "bold",
    textShadow: "0 0 2vw rgba(255,255,255,0.7)",
    marginBottom: "1rem",
  };

  const dateStyle = {
    fontSize: "3vw",       // responsive font size
    textShadow: "0 0 0.5vw rgba(255,255,255,0.5)",
    marginBottom: "0.5rem",
  };

  const weatherStyle = {
    fontSize: "2.5vw",     // responsive font size
    textShadow: "0 0 0.3vw rgba(255,255,255,0.5)",
  };

  return (
    <div style={container}>
      <div style={mirrorPanel}>
        <div style={clockStyle}>{time.toLocaleTimeString()}</div>
        <div style={dateStyle}>{time.toDateString()}</div>
        {weather && (
          <div style={weatherStyle}>
            {location}: {weather.temp_c}°C, {weather.condition.text}
          </div>
        )}
      </div>
    </div>
  );
}
