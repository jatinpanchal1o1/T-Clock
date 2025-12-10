import React, { useEffect, useState } from "react";

export default function RainbowClock() {
  const [time, setTime] = useState(new Date());
  const [hue, setHue] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(new Date());
      setHue(h => (h + 1) % 360);
    }, 100);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        background: `hsl(${hue}, 90%, 50%)`,
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "80px",
        fontFamily: "monospace",
        color: "#fff"
      }}
    >
      {time.toLocaleTimeString()}
    </div>
  );
}
