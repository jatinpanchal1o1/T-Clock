import "./index.css";
import Clock from "./fcf/Clock";
import HudClock from "./fcf/HUDClock";
import WeatherClock from "./fcf/WDTClock";
import Analog from "./fcf/AnalogClock";

function App() {
  return (
    <div className="App">
      {/* <Clock /> */}
      {/* <HudClock/> */}
      {/* <WeatherClock/> */}
      <Analog/> 

    </div>
  );
}

export default App;