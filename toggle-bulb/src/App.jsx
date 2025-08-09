import { useState } from "react";
import "./App.css";

function App() {
  const [onBulb, setOnBulb] = useState(false);

  const toggleBulb = () => setOnBulb(prev => !prev);

  return (
    <div className="app">
      <h1>Light Bulb Toggle</h1>
      <div className="bulb-container">
        <img
          src={
            onBulb
              ? "https://5.imimg.com/data5/WL/SG/MY-8835990/10w-gls-light-bulb.jpg"
              : "https://thumbs.dreamstime.com/b/d-illustration-empty-light-bulb-isolated-white-background-realistic-d-rendering-electric-lamp-inside-d-103349315.jpg"
          }
          alt={onBulb ? "Bulb On" : "Bulb Off"}
          className={`bulb ${onBulb ? "on" : "off"}`}
        />
      </div>
      <button
        className={`toggle-btn ${onBulb ? "btn-off" : "btn-on"}`}
        onClick={toggleBulb}
      >
        {onBulb ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}

export default App;
