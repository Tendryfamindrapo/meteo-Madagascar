import { useEffect, useState } from "react";
import "./Meteo.css"

type Meteo = {
  temperature: number;
  windspeed: number;
  weathercode: number;
  time: string;
};

function Meteomadagascar() {
  const [meteo, setMeteo] = useState<Meteo | null>(null);
  const [humidity, setHumidity] = useState<number | null>(null);
  const [location, setLocation] = useState<string>("");
  const [city, setCity] = useState<string>("Antananarivo");

  const cities: Record<
    string,
    { lat: number; lon: number; altitude: number }
  > = {
    Antananarivo: { lat: -18.9137, lon: 47.5361, altitude: 1276 },
    Toamasina: { lat: -18.1492, lon: 49.4023, altitude: 5 },
    Fianarantsoa: { lat: -21.4527, lon: 47.0857, altitude: 1200 },
    Mahajanga: { lat: -15.7167, lon: 46.3167, altitude: 26 },
    Toliara: { lat: -23.35, lon: 43.6667, altitude: 8 },
    Antsiranana: { lat: -12.2787, lon: 49.2917, altitude: 30 },
    Ambositra: { lat: -20.5303, lon: 47.2434, altitude: 1280 },
    Antsirabe: { lat: -19.8659, lon: 47.0333, altitude: 1500 },
    Morondava: { lat: -20.2833, lon: 44.2833, altitude: 10 },
    Manakara: { lat: -22.1333, lon: 48.0167, altitude: 6 },
    Mananjary: { lat: -21.2167, lon: 48.3333, altitude: 4 },
    Farafangana: { lat: -22.8167, lon: 47.8333, altitude: 7 },
    Sambava: { lat: -14.2667, lon: 50.1667, altitude: 6 },
    Antalaha: { lat: -14.9, lon: 50.2833, altitude: 8 },
    Vohemar: { lat: -13.3667, lon: 50.0, altitude: 5 },
    Ambanja: { lat: -13.6833, lon: 48.45, altitude: 26 },
    NosyBe: { lat: -13.3167, lon: 48.2667, altitude: 12 },
    Miandrivazo: { lat: -19.5167, lon: 45.4667, altitude: 70 },
    Moramanga: { lat: -18.95, lon: 48.2167, altitude: 920 },
    Brickaville: { lat: -18.8333, lon: 49.0667, altitude: 60 },
    Ihosy: { lat: -22.4, lon: 46.1167, altitude: 720 },
    Betroka: { lat: -23.3, lon: 46.0, altitude: 700 },
    Maintirano: { lat: -18.0667, lon: 44.0167, altitude: 20 },
    Besalampy: { lat: -16.75, lon: 44.4833, altitude: 15 },
  };

  // 🔵 Fonction image météo
  function getWeatherIcon(code: number) {
    if (code === 0) return "/images/sun.png";
    if (code >= 1 && code <= 2) return "/images/partly-cloudy.png";
    if (code === 3) return "/images/cloudy.png";
    if (code >= 45 && code <= 48) return "/images/fog.png";
    if (code >= 51 && code <= 67) return "/images/rain.png";
    if (code >= 80 && code <= 82) return "/images/rain.png";
    if (code >= 95) return "/images/storm.png";
    return "/images/cloudy.png";
  }

  useEffect(() => {
    const { lat, lon } = cities[city];

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relative_humidity_2m`
    )
      .then(res => res.json())
      .then(data => {
        setMeteo(data.current_weather);
        setHumidity(data.hourly.relative_humidity_2m[0]);
      })
      .catch(err => console.error("Erreur API météo:", err));

    fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
    )
      .then(res => res.json())
      .then(data => {
        setLocation(
          data.address.city ||
          data.address.town ||
          data.address.village ||
          "Localisation inconnue"
        );
      })
      .catch(err => console.error("Erreur API localisation:", err));

  }, [city]);

  return (
    <>
      <div className="container">
        <h1>METEO MADAGASCAR</h1>
      </div>

      <select value={city} onChange={(e) => setCity(e.target.value)}>
        {Object.keys(cities).map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <div className="all">
        <p>Ville : {location}</p>

        {meteo ? (
          <>
            <img
              src={getWeatherIcon(meteo.weathercode)}
              alt="weather icon"
              width={120}
            />
            <p>Température : {meteo.temperature}°C</p>
            <p>Vent : {meteo.windspeed} km/h</p>
            <p>Heure : {meteo.time}</p>
            <p>Code météo : {meteo.weathercode}</p>
            <p>Humidité : {humidity} %</p>
          </>
        ) : (
          <p>Chargement...</p>
        )}
      </div>
    </>
  );
}

export default Meteomadagascar;
