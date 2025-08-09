import React, { useEffect, useState } from "react";

export default function Temperature() {
  const [temperature, setTemperature] = useState(null);

  useEffect(() => {
    fetch("https://notpissin.pythonanywhere.com/temperature")
      .then(res => res.json())
      .then(data => setTemperature(data["temperature in hell"]))
      .catch(err => console.error("it is a possibility that the heat melted off the aluminium used in our thermometer device, but it could also mean the IT guy messed up, if he did then the error code is: ", err));
  }, []);

  return (
    <div>
      <h1>temperatur data</h1>
      {temperature !== null ? (
        <p>Current temperature in hell: {temperature} °C</p>
      ) : (
        <p>Loading temperature...</p>
      )}
    </div>
  );
}