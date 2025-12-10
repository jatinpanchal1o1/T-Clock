import React, { useState, useEffect } from "react";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState("London");

  const apiKey = "5c728cfd1ea14fc6ad3162608251012"; // Weather API key

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch weather when location changes
  useEffect(() => {
    fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`)
      .then((res) => res.json())
      .then((data) => setWeather(data.current))
      .catch((err) => console.log(err));
  }, [location]);

  // Binary digital sum
  const digitalSum = (num) =>
    num.toString(2).split("").filter((b) => b === "1").length;

  const colorFromSum = (sum) => {
    switch (sum) {
      case 1:
        return { r: 0, g: 0, b: 255 }; // Blue
      case 2:
        return { r: 255, g: 0, b: 0 }; // Red
      case 3:
        return { r: 0, g: 255, b: 0 }; // Green
      default:
        return { r: 255, g: 255, b: 255 }; // White
    }
  };

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hColor = colorFromSum(digitalSum(hours));
  const mColor = colorFromSum(digitalSum(minutes));
  const sColor = colorFromSum(digitalSum(seconds));

  // Mix RGB colors
  const r = Math.floor((hColor.r + mColor.r + sColor.r) / 3);
  const g = Math.floor((hColor.g + mColor.g + sColor.g) / 3);
  const b = Math.floor((hColor.b + mColor.b + sColor.b) / 3);

  const bgColor = `rgb(${r}, ${g}, ${b})`;

  // -------- RESPONSIVE STYLES --------
  const container = {
    width: "100vw",
    height: "100vh",
    backgroundColor: bgColor,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    transition: "background-color 0.5s linear",
    fontFamily: "monospace",
  };

  const mirrorPanel = {
    width: "100%",
    maxWidth: "650px",
    padding: "30px 40px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.08)",
    border: "2px solid rgba(255,255,255,0.25)",
    boxShadow: "0 0 50px rgba(0,0,0,0.5)",
    backdropFilter: "blur(10px)",
    textAlign: "center",
    color: "#fff",
  };

  const clockStyle = {
    fontSize: "clamp(40px, 12vw, 140px)",
    fontWeight: "bold",
    marginBottom: "15px",
    textShadow: "0 0 20px rgba(255,255,255,0.7)",
  };

  const dateStyle = {
    fontSize: "clamp(18px, 3vw, 32px)",
    marginBottom: "10px",
  };

  const weatherStyle = {
    fontSize: "clamp(16px, 2.5vw, 28px)",
    marginTop: "15px",
  };

  const selectorStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "20px",
    borderRadius: "12px",
    border: "none",
    fontSize: "20px",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    outline: "none",
    cursor: "pointer",
  };

  return (
    <div style={container}>
      <div style={mirrorPanel}>
        
        {/* ⏳ CLOCK */}
        <div style={clockStyle}>
          {time.toLocaleTimeString()}
        </div>

        {/* 📅 DATE */}
        <div style={dateStyle}>
          {time.toDateString()}
        </div>

        {/* 📍 LOCATION SELECTOR */}
        <select
          style={selectorStyle}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
//   const locationsAre = ["Greece","Egypt","Russia","Saudi Arabia","India","Sri Lanka","Nepal","Australia","Japan","China","Hong Kong","Vietnam","Somalia","Morocco","Switzerland","United Kingdom","Brazil","United States","Kingman Reef","Canada","Brazil","Greenland","New Zealand","Israel","Italy","Germany","Spain","Portugal","Bermuda","Cuba","Bahamas","Mexico"];

          <option value="London">London</option>
          <option value="New York">New York</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Tokyo">Tokyo</option>
          <option value="Dubai">Dubai</option>
          <option value="Sydney">Sydney</option>
          <option value="Paris">Paris</option>
          <option value="Egypt">Egypt</option>
          <option value="Russia">Russia</option>
          <option value="Saudi Arabia">Saudi Arabia</option>
          <option value="India">India</option>
          <option value="Sri Lanka">Sri Lanka</option>
          <option value="Nepal">Nepal</option>
          <option value="China">China</option>
          <option value="Bermuda">Bermuda</option>
          <option value="Greece">Portugal</option>
          <option value="Somalia">Somalia</option>
          <option value="Morocco">Morocco</option>
          <option value="Israel">Israel</option>
          <option value="Greenland">Greenland</option>
          <option value="Germany">Germany</option>
        </select>

        {/* 🌤 WEATHER DATA */}
        {weather && (
          <div style={weatherStyle}>
            🌡 {weather.temp_c}°C — {weather.condition.text}
          </div>
        )}
      </div>
    </div>
  );
}
