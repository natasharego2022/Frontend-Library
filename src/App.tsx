// App.tsx
import { useEffect, useState } from "react";
import { getWeather } from "./api";

function App() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    getWeather().then(setData);
  }, []);

  return (
    <div>
      <h1>Weather</h1>
      {data.map((w, i) => (
        <div key={i}>{w.summary}</div>
      ))}
    </div>
  );
}

export default App;