import React, { useState, useEffect } from "react";

export default function HudClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        background: "black",
        color: "#0f0",
        fontFamily: "monospace",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "70px",
        border: "4px solid #0f0",
        boxShadow: "0 0 20px #0f0 inset"
      }}
    >
      {time.toLocaleTimeString()}
    </div>
  );
}
