// Fixed and fully regenerated Weather App (complete, valid React file)
// Theme: Modern Glassmorphism & Professional Tailwind styling

import React, { useState, useEffect, useRef } from "react";

function WeatherCard({ data }) {
  if (!data) return null;

  const { name } = data.location;
  const { temp_c, feelslike_c, condition, humidity, wind_kph, pressure_mb } = data.current;

  return (
    <div className="mt-8 bg-white/20 dark:bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl transition-all text-white">
      <div className="flex justify-between items-center gap-8">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide drop-shadow-md">{name}</h2>
          <p className="mt-2 capitalize text-white/80 text-lg">{condition.text}</p>
        </div>

        <div className="flex items-center gap-6">
          <img src={`https:${condition.icon}`} alt="icon" className="w-28 h-28 drop-shadow-xl" />
          <div className="text-right">
            <p className="text-7xl font-extrabold leading-none drop-shadow-xl">{Math.round(temp_c)}°C</p>
            <p className="text-sm mt-1 text-white/70">Feels like {Math.round(feelslike_c)}°C</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mt-10">
        {[
          { label: "Humidity", value: `${humidity}%` },
          { label: "Wind", value: `${wind_kph} kph` },
          { label: "Pressure", value: `${pressure_mb} hPa` },
        ].map((i) => (
          <div
            key={i.label}
            className="p-5 rounded-2xl bg-white/10 dark:bg-white/5 border border-white/20 backdrop-blur-xl text-center hover:bg-white/20 transition-all shadow-lg"
          >
            <p className="text-xs text-white/70 uppercase tracking-wider">{i.label}</p>
            <p className="text-xl font-semibold mt-1">{i.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dark") || "false");
    } catch {
      return false;
    }
  });

  const debounceRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [dark]);

  useEffect(() => {
    if (!query) return;
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchWeather(query), 500);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const fetchWeather = async (q) => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const apiKey = process.env.REACT_APP_WEATHER_KEY;
      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(q)}&aqi=no`;

      const res = await fetch(url);

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
    } catch (e) {
      setError(e.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  };

  const onSearch = () => {
    if (!city.trim()) return setError("Please enter a city name");
    setQuery(city.trim());
  };

  const onKey = (e) => e.key === "Enter" && onSearch();
  const pick = (s) => {
    setCity(s);
    setQuery(s);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-indigo-500 via-blue-700 to-sky-900 dark:from-gray-900 dark:via-black dark:to-gray-900 text-white transition-all">
      <div className="w-full max-w-4xl">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-6xl font-extrabold drop-shadow-2xl tracking-tight">Weatherify</h1>
            <p className="text-sm text-white/80 mt-2 tracking-wide">Fast • Clean • Accurate</p>
          </div>
        </header>

        <main>
          <div className="bg-white/10 dark:bg-white/5 backdrop-blur-2xl border border-white/20 shadow-2xl p-10 rounded-3xl">
            <div className="flex gap-8 items-start">
              <div className="flex-1">
                <div className="relative">
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={onKey}
                    placeholder="Search city..."
                    className="w-full p-4 pl-5 rounded-2xl bg-white/20 border border-white/20 text-white placeholder:text-white/70 outline-none shadow-inner backdrop-blur-xl focus:bg-white/25 transition-all"
                  />

                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-3">
                    <button
                      onClick={() => {
                        setCity("");
                        setQuery("");
                        setWeather(null);
                        setError("");
                      }}
                      className="p-2 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-xl transition-all"
                      aria-label="Clear"
                    >
                      ✕
                    </button>

                    <button
                      onClick={onSearch}
                      className="px-4 py-2 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 shadow-md active:scale-95 transition-all"
                    >
                      Search
                    </button>
                  </div>
                </div>

             

                {error && <p className="mt-4 text-sm text-red-300 font-medium">{error}</p>}

                {loading && (
                  <div className="mt-10 p-10 bg-white/10 rounded-2xl backdrop-blur-xl flex justify-center">
                    <svg className="w-12 h-12 animate-spin" viewBox="0 0 50 50">
                      <circle cx="25" cy="25" r="20" strokeWidth="5" stroke="white" strokeOpacity="0.2" fill="none" />
                      <path d="M25 5a20 20 0 0114.14 34.14" strokeWidth="5" stroke="white" strokeLinecap="round" fill="none" />
                    </svg>
                  </div>
                )}

                {!loading && weather && <WeatherCard data={weather} />}
              </div>

            </div>
          </div>

          <footer className="mt-8 text-center text-xs text-white/70 tracking-wide">Built with ❤️ using React + TailwindCSS</footer>
        </main>
      </div>
    </div>
  );
}
