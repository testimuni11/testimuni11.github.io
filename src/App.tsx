import { useEffect, useState } from "react";

type WeatherData = {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  high: number;
  low: number;
  condition: string;
  hourly: { label: string; temperature: number }[];
  updatedAt: Date;
};

const weatherDescriptions: Record<number, string> = {
  0: "Cerah",
  1: "Cerah berawan",
  2: "Berawan sebagian",
  3: "Berawan",
  45: "Berkabut",
  48: "Kabut berembun",
  51: "Gerimis ringan",
  53: "Gerimis",
  55: "Gerimis lebat",
  61: "Hujan ringan",
  63: "Hujan",
  65: "Hujan lebat",
  80: "Hujan lokal",
  81: "Hujan sedang",
  82: "Hujan lebat",
  95: "Badai petir",
  96: "Badai petir",
  99: "Badai petir",
};

type IconName =
  | "phone"
  | "message"
  | "safari"
  | "music"
  | "photo"
  | "camera"
  | "settings"
  | "clock"
  | "notes"
  | "calendar"
  | "weather"
  | "calculator"
  | "mail"
  | "store"
  | "heart"
  | "map";
const paths: Record<string, React.ReactNode> = {
  phone: <path d="m8 3 3 6-3 2c2 4 4 6 8 7l2-3 5 3c0 5-4 6-8 4C8 19 3 13 3 7c0-3 2-4 5-4Z" />,
  message: <path d="M22 11c0 6-7 10-13 7l-6 3 2-6C1 7 7 2 13 3c5 0 9 3 9 8Z" />,
  safari: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m16 7-3 7-6 3 3-7Z" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V6l11-3v13M9 9l11-3" />
      <ellipse cx="6" cy="19" rx="3" ry="2.5" />
      <ellipse cx="17" cy="17" rx="3" ry="2.5" />
    </>
  ),
  camera: (
    <>
      <path d="M3 7h4l2-3h6l2 3h4v14H3Z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  settings: (
    <>
      <path d="m9 3-1 3-3 1-2 4 2 3v4l4 3 3-1 3 1 4-3v-4l2-3-2-4-3-1-1-3Z" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 5v7l4 3" />
    </>
  ),
  notes: (
    <>
      <path d="M5 3h14v19H5zM5 8h14M8 12h8M8 16h8" />
    </>
  ),
  weather: (
    <>
      <circle cx="9" cy="9" r="4" />
      <path d="M9 1v2M1 9h2M3 3l2 2M15 3l-2 2M6 20h13a4 4 0 0 0 0-8 6 6 0 0 0-11 2 3 3 0 0 0-2 6Z" />
    </>
  ),
  calculator: (
    <>
      <rect x="4" y="2" width="16" height="21" rx="3" />
      <path d="M7 6h10M8 12h1m6 0h1m-8 4h1m6 0h1m-8 4h1m6 0h1" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  store: (
    <>
      <path d="m8 3 11 18M16 3 5 21M2 16h20" />
    </>
  ),
  heart: <path d="M12 21 3 12C-3 4 7-1 12 6c5-7 15-2 9 6Z" />,
  map: (
    <>
      <path d="m2 5 6-3 8 3 6-3v18l-6 3-8-3-6 3ZM8 2v18M16 5v18" />
    </>
  ),
};
function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || paths.store}
    </svg>
  );
}
const apps: { id: IconName; label: string; color: string }[] = [
  { id: "calendar", label: "Kalender", color: "white" },
  { id: "photo", label: "Foto", color: "white" },
  { id: "camera", label: "Kamera", color: "silver" },
  { id: "mail", label: "Mail", color: "blue" },
  { id: "clock", label: "Jam", color: "black" },
  { id: "map", label: "Peta", color: "map" },
  { id: "weather", label: "Cuaca", color: "blue" },
  { id: "notes", label: "Catatan", color: "yellow" },
  { id: "store", label: "App Store", color: "blue" },
  { id: "heart", label: "Kesehatan", color: "white red" },
  { id: "calculator", label: "Kalkulator", color: "charcoal" },
  { id: "settings", label: "Pengaturan", color: "silver" },
];
const dock = [
  { id: "phone", label: "Telepon", color: "green" },
  { id: "safari", label: "Safari", color: "white cyan" },
  { id: "message", label: "Pesan", color: "green" },
  { id: "music", label: "Musik", color: "pink" },
] as const;
function AppIcon({ id, color }: { id: string; color: string }) {
  return (
    <div className={`app-icon ${color}`}>
      {id === "calendar" ? (
        <div className="calendar-icon">
          <span>KAM</span>
          <b>21</b>
        </div>
      ) : id === "photo" ? (
        <div className="flower">
          {Array.from({ length: 8 }, (_, i) => (
            <i
              key={i}
              style={{ transform: `rotate(${i * 45}deg)`, background: `hsl(${i * 45}, 88%, 61%)` }}
            />
          ))}
        </div>
      ) : (
        <Icon name={id} size={33} />
      )}
    </div>
  );
}
const photoGradients = [
  "#e2ad8b,#789a80",
  "#b9d8db,#376c70",
  "#f8cc91,#d9826f",
  "#c0b6cb,#6a748f",
  "#e8e6d5,#94a27e",
  "#e6b4a5,#9a6681",
];

export default function App() {
  const [active, setActive] = useState<string | null>(null);
  const [wallpaper, setWallpaper] = useState(0);
  const [now, setNow] = useState(new Date());
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);
  const [notes, setNotes] = useState(
    "Hal-hal kecil yang menyenangkan\n\nSinar matahari pagi.\nPlaylist favorit di perjalanan.\nWaktu untuk diri sendiri.",
  );
  const [calc, setCalc] = useState("0");
  const [dial, setDial] = useState("");
  const [call, setCall] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [toggles, setToggles] = useState([true, true, false]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherError, setWeatherError] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    let cancelled = false;

    async function fetchWeather() {
      try {
        const params = new URLSearchParams({
          latitude: "-7.7956",
          longitude: "110.3695",
          current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code",
          hourly: "temperature_2m",
          daily: "temperature_2m_max,temperature_2m_min",
          timezone: "Asia/Jakarta",
          forecast_days: "2",
        });
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
        if (!response.ok) throw new Error("Cuaca tidak tersedia");

        const data = await response.json();
        const currentHour = data.current.time.slice(0, 13);
        const startIndex = Math.max(
          0,
          data.hourly.time.findIndex((value: string) => value.slice(0, 13) >= currentHour),
        );
        const hourly = data.hourly.time
          .slice(startIndex, startIndex + 5)
          .map((value: string, index: number) => ({
            label:
              index === 0
                ? "Kini"
                : new Date(value).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
            temperature: Math.round(data.hourly.temperature_2m[startIndex + index]),
          }));

        if (!cancelled) {
          setWeather({
            temperature: Math.round(data.current.temperature_2m),
            apparentTemperature: Math.round(data.current.apparent_temperature),
            humidity: Math.round(data.current.relative_humidity_2m),
            high: Math.round(data.daily.temperature_2m_max[0]),
            low: Math.round(data.daily.temperature_2m_min[0]),
            condition: weatherDescriptions[data.current.weather_code] ?? "Cuaca berubah",
            hourly,
            updatedAt: new Date(),
          });
          setWeatherError(false);
        }
      } catch {
        if (!cancelled) setWeatherError(true);
      }
    }

    fetchWeather();
    const weatherTimer = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(weatherTimer);
    };
  }, []);
  const time = now
    .toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
    .replace(".", ":");
  const allApps = [...apps, ...dock];
  const title = allApps.find((a) => a.id === active)?.label;
  function calculate(value: string) {
    if (value === "AC") return setCalc("0");
    if (value === "⌫") return setCalc(calc.length > 1 ? calc.slice(0, -1) : "0");
    if (value === "=") {
      const match = calc.match(/^(-?[\d.]+)([+\-×÷])(-?[\d.]+)$/);
      if (!match) return;
      const a = Number(match[1]),
        b = Number(match[3]);
      const result =
        match[2] === "+" ? a + b : match[2] === "-" ? a - b : match[2] === "×" ? a * b : a / b;
      return setCalc(Number.isFinite(result) ? String(Number(result.toFixed(7))) : "Error");
    }
    setCalc(calc === "0" || calc === "Error" ? value : calc + value);
  }
  function appContent() {
    switch (active) {
      case "calculator":
        return (
          <div className="calculator">
            <div className="calc-display">{calc}</div>
            <div className="calc-keys">
              {[
                "AC",
                "⌫",
                "%",
                "÷",
                "7",
                "8",
                "9",
                "×",
                "4",
                "5",
                "6",
                "-",
                "1",
                "2",
                "3",
                "+",
                "0",
                ".",
                "=",
              ].map((v) => (
                <button
                  className={`${["÷", "×", "-", "+", "="].includes(v) ? "operator" : ""} ${v === "0" ? "zero" : ""}`}
                  key={v}
                  onClick={() => (v === "%" ? setCalc(String(Number(calc) / 100)) : calculate(v))}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        );
      case "notes":
        return (
          <div className="notes-app">
            <div className="note-meta">24 September 2024 pukul {time}</div>
            <textarea
              aria-label="Isi catatan"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <small>Catatan sementara · bebas tuliskan idemu</small>
          </div>
        );
      case "weather":
        return (
          <div className="weather-app">
            <p>Yogyakarta</p>
            <strong>{weather ? `${weather.temperature}°` : "--°"}</strong>
            <span>
              {weather?.condition ?? (weatherError ? "Data tidak tersedia" : "Memuat cuaca…")}
            </span>
            <p className="weather-range">
              T: {weather ? `${weather.high}°` : "--°"} &nbsp; R:{" "}
              {weather ? `${weather.low}°` : "--°"}
            </p>
            <div className="forecast">
              <p>Prakiraan cuaca per jam di Yogyakarta.</p>
              <div>
                {(weather?.hourly ?? []).map((hour) => (
                  <div key={hour.label}>
                    <span>{hour.label}</span>
                    <Icon name="weather" />
                    <b>{hour.temperature}°</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="weather-detail">
              <span>
                TERASA SEPERTI<b>{weather ? `${weather.apparentTemperature}°` : "--°"}</b>
              </span>
              <span>
                KELEMBAPAN<b>{weather ? `${weather.humidity}%` : "--%"}</b>
              </span>
            </div>
            <small>
              {weather
                ? `Diperbarui ${weather.updatedAt.toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })} · Open-Meteo`
                : weatherError
                  ? "Gagal mengambil data · akan dicoba kembali"
                  : "Mengambil data cuaca realtime…"}
            </small>
          </div>
        );
      case "music":
        return (
          <div className="music-app">
            <div className="album-art">
              <div className="album-orb" />
              <span>
                slow
                <br />
                mornings.
              </span>
              <small>THE EVERYDAY COLLECTION</small>
            </div>
            <div className="song-title">
              <div>
                <h3>{["A little slower", "Golden hour", "Sunday kind of love"][track]}</h3>
                <p>Studio Sessions · Chill mix</p>
              </div>
              <button
                onClick={() => setToggles([toggles[0], toggles[1], !toggles[2]])}
                aria-label="Sukai lagu"
                className={toggles[2] ? "liked" : ""}
              >
                <Icon name="heart" />
              </button>
            </div>
            <div className={`progress-track ${playing ? "running" : ""}`}>
              <i />
            </div>
            <div className="track-time">
              <span>0:00</span>
              <span>3:42</span>
            </div>
            <div className="player-controls">
              <button onClick={() => setTrack((track + 2) % 3)} aria-label="Lagu sebelumnya">
                ◀◀
              </button>
              <button
                className="play-button"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? "Jeda" : "Putar"}
              >
                {playing ? "Ⅱ" : "▶"}
              </button>
              <button onClick={() => setTrack((track + 1) % 3)} aria-label="Lagu berikutnya">
                ▶▶
              </button>
            </div>
            <small className="preview-note">Pratinjau pemutar · tanpa audio</small>
          </div>
        );
      case "photo":
        return (
          <div className="photos-app">
            <p className="app-subtitle">Momen kecil, kenangan besar.</p>
            {selectedPhoto !== null ? (
              <button
                className="photo-expanded"
                style={{ background: `linear-gradient(150deg,${photoGradients[selectedPhoto]})` }}
                onClick={() => setSelectedPhoto(null)}
                aria-label="Kembali ke galeri"
              >
                <span className={`landscape landscape-${selectedPhoto % 3}`} />
                <span>Kembali ke semua foto</span>
              </button>
            ) : (
              <div className="photo-grid">
                {[...photoGradients, ...photoGradients].map((g, i) => (
                  <button
                    aria-label={`Buka foto ${i + 1}`}
                    onClick={() => setSelectedPhoto(i % 6)}
                    style={{ background: `linear-gradient(150deg,${g})` }}
                    key={i}
                  >
                    <span className={`landscape landscape-${i % 3}`} />
                  </button>
                ))}
              </div>
            )}
            <small>12 karya · koleksi lanskap abstrak</small>
          </div>
        );
      case "settings":
        return (
          <div className="settings-app">
            <div className="profile">
              <div>AD</div>
              <span>
                <b>Alex Design</b>
                <small>Ruang personal kamu</small>
              </span>
            </div>
            <h4>TAMPILAN</h4>
            <section>
              <p>
                Wallpaper <span>Pilih suasanamu</span>
              </p>
              <div className="wallpaper-options">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    aria-label={`Wallpaper ${i + 1}`}
                    onClick={() => setWallpaper(i)}
                    className={`wallpaper-${i} ${wallpaper === i ? "selected" : ""}`}
                  >
                    {wallpaper === i && "✓"}
                  </button>
                ))}
              </div>
            </section>
            <h4>PREFERENSI</h4>
            <section>
              {["Wi-Fi", "Bluetooth"].map((v, i) => (
                <div className="setting-row" key={v}>
                  <span>{v}</span>
                  <button
                    role="switch"
                    aria-checked={toggles[i]}
                    aria-label={v}
                    className={`switch ${toggles[i] ? "on" : ""}`}
                    onClick={() => setToggles(toggles.map((t, n) => (n === i ? !t : t)))}
                  >
                    <i />
                  </button>
                </div>
              ))}
            </section>
            <p className="settings-footnote">
              iOS · Dibuat untuk dijelajahi.
              <br />
              Semua perubahan hanya untuk sesi ini.
            </p>
          </div>
        );
      case "phone":
        return (
          <div className="phone-app">
            <div className="dial-number">{call ? "Memanggil…" : dial || "Masukkan nomor"}</div>
            <div className="dial-grid">
              {"123456789*0#".split("").map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    setCall(false);
                    setDial(dial + v);
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
            <button
              className={`call-button ${call ? "end-call" : ""}`}
              onClick={() => dial && setCall(!call)}
              aria-label={call ? "Akhiri panggilan simulasi" : "Simulasi panggilan"}
            >
              <Icon name="phone" size={30} />
            </button>
            <button
              className="clear-dial"
              onClick={() => {
                setDial(dial.slice(0, -1));
                setCall(false);
              }}
            >
              Hapus
            </button>
            <small>Panggilan simulasi, tidak terhubung ke jaringan.</small>
          </div>
        );
      case "clock":
        return (
          <div className="clock-app">
            <div className="analog-clock">
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} style={{ transform: `rotate(${i * 30}deg)` }} />
              ))}
              <div
                className="hand hour"
                style={{ transform: `rotate(${now.getHours() * 30 + now.getMinutes() / 2}deg)` }}
              />
              <div
                className="hand minute"
                style={{ transform: `rotate(${now.getMinutes() * 6}deg)` }}
              />
              <div
                className="hand second"
                style={{ transform: `rotate(${now.getSeconds() * 6}deg)` }}
              />
              <b />
            </div>
            <h2>{time}</h2>
            <p>Waktu lokal perangkat</p>
          </div>
        );
      case "calendar":
        return (
          <div className="calendar-app">
            <p>2027</p>
            <h2>Januari</h2>
            <div className="month-grid">
              {["S", "S", "R", "K", "J", "S", "M"].map((d, i) => (
                <b key={`d${i}`}>{d}</b>
              ))}
              {Array.from({ length: 4 }, (_, i) => (
                <span key={`e${i}`} />
              ))}
              {Array.from({ length: 31 }, (_, i) => (
                <button
                  onClick={(e) => {
                    e.currentTarget.parentElement
                      ?.querySelector(".chosen")
                      ?.classList.remove("chosen");
                    e.currentTarget.classList.add("chosen");
                  }}
                  className={i === 20 ? "chosen" : ""}
                  key={i}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="calendar-event">
              <span>SEHARIAN</span>
              <b>TESTIMUNI#11</b>
              <p>Kamis, 21 Januari 2027</p>
            </div>
          </div>
        );
      case "safari":
        return (
          <div className="safari-app">
            <div className="safari-heading">
              <Icon name="safari" size={60} />
              <h2>Mau menjelajah ke mana?</h2>
              <p>Temukan inspirasi berikutnya.</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (search.trim())
                  window.open(
                    `https://www.google.com/search?q=${encodeURIComponent(search)}`,
                    "_blank",
                    "noopener,noreferrer",
                  );
              }}
            >
              <input
                aria-label="Cari di web"
                placeholder="Cari di web…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit">Cari ↗</button>
            </form>
            <small>Pencarian dibuka di tab baru.</small>
          </div>
        );
      case "message":
      case "mail":
        return (
          <div className="inbox-app">
            <input
              placeholder={active === "mail" ? "Cari email" : "Cari pesan"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {[
              { name: "Selamat Datang", text: "Selamat datang di ruang barumu.", letter: "S" },
              { name: "Untuk dirimu", text: "Jangan lupa beristirahat hari ini.", letter: "A" },
            ]
              .filter((m) => (m.name + m.text).toLowerCase().includes(search.toLowerCase()))
              .map((m) => (
                <details key={m.name}>
                  <summary>
                    <span className="avatar">{m.letter}</span>
                    <span>
                      <b>{m.name}</b>
                      <p>{m.text}</p>
                    </span>
                    <small>09.41</small>
                  </summary>
                  <p className="message-body">
                    {m.text} Ini adalah pesan contoh. Silakan jelajahi semua aplikasi dan temukan
                    hal kecil yang menyenangkan.
                  </p>
                </details>
              ))}
            <small className="preview-note">Kotak masuk demo · tidak mengirim pesan</small>
          </div>
        );
      case "map":
        return (
          <div className="map-app">
            <div className="map-roads" />
            <div className="map-park" />
            <span className="map-label">MENTENG</span>
            <div className="map-pin">
              <i />
            </div>
            <div className="map-card">
              <h3>Di sinilah kamu.</h3>
              <p>Jakarta, Indonesia</p>
              <small>Peta ilustrasi · bukan lokasi aktual</small>
            </div>
          </div>
        );
      case "camera":
        return (
          <div className="camera-app">
            <div className="camera-view">
              <Icon name="camera" size={54} />
              <h3>Abadikan sudut pandangmu.</h3>
              <p>Kamera tidak diaktifkan dalam demo ini.</p>
            </div>
            <span>FOTO</span>
            <button
              aria-label="Buka koleksi foto"
              className="shutter"
              onClick={() => setActive("photo")}
            />
            <small>Ketuk untuk melihat koleksi foto</small>
          </div>
        );
      default:
        return (
          <div className="store-app">
            <span className="eyebrow">PILIHAN HARI INI</span>
            <h2>
              Sedikit aplikasi.
              <br />
              Banyak kemungkinan.
            </h2>
            <p>Semua yang kamu butuhkan, di satu layar.</p>
            {[apps[7], dock[3], apps[1]].map((a) => (
              <div className="store-row" key={a.id}>
                <AppIcon id={a.id} color={a.color} />
                <div>
                  <b>{a.label}</b>
                  <small>Dibuat untuk keseharianmu</small>
                </div>
                <button onClick={() => setActive(a.id)}>Buka</button>
              </div>
            ))}
          </div>
        );
    }
  }
  return (
    <main className="ios-only">
      <section className="ios-device-holder" aria-label="Layar iPhone">
        <div className={`phone-frame wallpaper-${wallpaper}`}>
          <div className="wallpaper-shapes">
            <i />
            <i />
            <i />
          </div>
          <div
            className={`status-bar ${active && !["weather", "calculator", "camera"].includes(active) ? "dark-status" : ""}`}
          >
            <b>{time}</b>
            <div className="dynamic-island" />
            <div className="status-icons">
              <svg viewBox="0 0 18 12" width="16">
                <path
                  d="M1 11V8h3v3M6 11V6h3v5m2 0V3h3v8m2 0V0h2v11"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <svg
                width="16"
                height="12"
                viewBox="0 0 20 15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path d="M1 4q9-7 18 0M4 8q6-5 12 0M8 12q2-2 4 0" />
              </svg>
              <span className="battery">
                <i />
              </span>
            </div>
          </div>
          <div className="home-screen">
            <div className="widget-grid">
              <button className="weather-widget" onClick={() => setActive("weather")}>
                <span>
                  Yogyakarta <span className="location-arrow">↗</span>
                </span>
                <strong>{weather ? `${weather.temperature}°` : "--°"}</strong>
                <div className="widget-weather-icon">
                  <Icon name="weather" size={28} />
                </div>
                <b>{weather?.condition ?? (weatherError ? "Tidak tersedia" : "Memuat…")}</b>
                <small>
                  T:{weather ? `${weather.high}°` : "--°"} R:
                  {weather ? `${weather.low}°` : "--°"}
                </small>
              </button>
              <button className="calendar-widget" onClick={() => setActive("calendar")}>
                <span>KAMIS · JANUARI</span>
                <strong>21</strong>
                <div className="widget-event">
                  <b>TESTIMUNI#11</b>
                  <small>Sepanjang hari</small>
                </div>
              </button>
            </div>
            <div className="app-grid">
              {apps.map((a) => (
                <button
                  className="app-button"
                  key={a.id}
                  onClick={() => {
                    setActive(a.id);
                    setSearch("");
                  }}
                >
                  <AppIcon id={a.id} color={a.color} />
                  <span>{a.label}</span>
                  {a.id === "mail" && <b className="badge">2</b>}
                </button>
              ))}
            </div>
            <button className="home-search" onClick={() => setSearchOpen(true)}>
              <span className="search-symbol" /> Cari
            </button>
            <div className="dock">
              {dock.map((a) => (
                <button
                  key={a.id}
                  onClick={() => {
                    setActive(a.id);
                    setSearch("");
                  }}
                  aria-label={a.label}
                >
                  <AppIcon id={a.id} color={a.color} />
                </button>
              ))}
            </div>
          </div>
          {active && (
            <section className={`app-window app-${active}`}>
              <header>
                <button onClick={() => setActive(null)} aria-label="Kembali ke layar utama">
                  ‹ <span>Beranda</span>
                </button>
                <h2>{title}</h2>
                <span className="app-header-spacer" />
              </header>
              <div className="app-content">{appContent()}</div>
            </section>
          )}
          {searchOpen && (
            <div className="search-overlay">
              <div className="search-bar">
                <span className="search-symbol" />
                <input
                  autoFocus
                  aria-label="Cari aplikasi"
                  placeholder="Cari aplikasi…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearch("");
                  }}
                >
                  Batal
                </button>
              </div>
              <p>APLIKASI</p>
              <div className="search-results">
                {allApps
                  .filter((a) => a.label.toLowerCase().includes(search.toLowerCase()))
                  .map((a) => (
                    <button
                      key={a.id}
                      onClick={() => {
                        setActive(a.id);
                        setSearchOpen(false);
                        setSearch("");
                      }}
                    >
                      <AppIcon id={a.id} color={a.color} />
                      <span>{a.label}</span>
                    </button>
                  ))}
              </div>
              {!allApps.some((a) => a.label.toLowerCase().includes(search.toLowerCase())) && (
                <p className="no-result">Tidak ada aplikasi yang ditemukan.</p>
              )}
            </div>
          )}
          <button
            className={`home-indicator ${active && !["weather", "calculator", "camera"].includes(active) ? "dark-indicator" : ""}`}
            aria-label="Kembali ke beranda"
            onClick={() => {
              setActive(null);
              setSearchOpen(false);
            }}
          />
        </div>
      </section>
    </main>
  );
}
