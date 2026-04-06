

export async function getWeather() {
  const res = await fetch("http://localhost:5109/weatherforecast");
  return res.json();
}