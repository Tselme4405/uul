// app.jsx — "Өнөөдөр юу хийх вэ?" mood & event flow
const { useState, useEffect, useRef, useCallback } = React;

/* ============ THEME PRESETS (the 3 directions) ============ */
const DIRECTIONS = {
  sage: {
    label: "Намуун ногоон",
    vars: {
      "--bg": "#f4f1e7",
      "--surface": "#fffdf7",
      "--ink": "#2c352a",
      "--muted": "#6c7563",
      "--accent": "#788f54",
      "--on-accent": "#fbfaf4",
      "--line": "#90a06f",
    },
  },
  golden: {
    label: "Алтан үдэш",
    vars: {
      "--bg": "#f7efe1",
      "--surface": "#fffaef",
      "--ink": "#3a2f20",
      "--muted": "#7c6a4f",
      "--accent": "#c1893a",
      "--on-accent": "#fffaef",
      "--line": "#c79b54",
    },
  },
  morning: {
    label: "Сэрүүн өглөө",
    vars: {
      "--bg": "#f8f6f1",
      "--surface": "#ffffff",
      "--ink": "#33402f",
      "--muted": "#7f8975",
      "--accent": "#9aaE7f",
      "--on-accent": "#ffffff",
      "--line": "#a7b78c",
    },
  },
};
const ACCENTS = {
  auto: null,
  sage: {
    "--accent": "#788f54",
    "--line": "#90a06f",
    "--on-accent": "#fbfaf4",
  },
  gold: {
    "--accent": "#c1893a",
    "--line": "#c79b54",
    "--on-accent": "#fffaef",
  },
  terra: {
    "--accent": "#bc6a47",
    "--line": "#cf8a68",
    "--on-accent": "#fff7f1",
  },
  plum: {
    "--accent": "#8d6a86",
    "--line": "#a98aa2",
    "--on-accent": "#fbf6fa",
  },
};
const FONTS = {
  classic: {
    label: "Сонгодог",
    display: "Cormorant Garamond",
    body: "Manrope",
  },
  soft: { label: "Зөөлөн", display: "Playfair Display", body: "Nunito Sans" },
  bold: { label: "Тод", display: "Spectral", body: "Mulish" },
};

const QUOTES = [
  "Зүгээр ээ. Гүн амьсгаа аваад… бүх юмыг түр мартъя.",
  "Стресс бол түр зуурын зочин. Амралт бол жинхэнэ найз.",
  "Бодлоо хойш тавиад нэг балга кофе уу.",
  "Дэлхий чамайг ядраасан ч нэг амттан урамшуулна.",
  "Хаалгаа онгойлгоод гар. Стрессээ гэртээ орхи.",
  "Одоохондоо бүх юмыг шийдэхгүй. Эхлээд амьсгаа ав.",
];

/* ============ PLACES ============ */
const PLACES = [
  {
    id: "talkh",
    cat: "",
    name: "Cinnamon roll",
    img: "img/rolls-cut.png",
    cut: true,
    line: "Энэ аймар гоё амттай юм байна лээ.",
    calm: "",
  },
  {
    id: "kofe",
    cat: "",
    name: "Халуун чацаргана",
    img: "img/chatsargana-cut.png",
    cut: true,
    line: "CU, GS-ийн scam bichnuud шиг биш.",
    calm: "",
  },
];

/* ============ WEATHER ============ */
const WX = {
  clear: { mn: "Цэлмэг, нартай", icon: "sun", fit: "outdoor" },
  cloud: { mn: "Багавтар үүлтэй", icon: "cloud", fit: "any" },
  fog: { mn: "Манантай", icon: "cloud", fit: "indoor" },
  rain: { mn: "Бороотой", icon: "rain", fit: "indoor" },
  snow: { mn: "Цастай", icon: "snow", fit: "indoor" },
  storm: { mn: "Аадар бороотой", icon: "rain", fit: "indoor" },
};
function codeToWx(c) {
  if (c === 0) return WX.clear;
  if ([1, 2, 3].includes(c)) return WX.cloud;
  if ([45, 48].includes(c)) return WX.fog;
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(c))
    return WX.rain;
  if ([71, 73, 75, 77, 85, 86].includes(c)) return WX.snow;
  if ([95, 96, 99].includes(c)) return WX.storm;
  return WX.cloud;
}
function WxIcon({ kind, size = 30, stroke = "currentColor" }) {
  const p = {
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (kind === "sun")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...p}>
        <circle cx="12" cy="12" r="4.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
          <line
            key={d}
            x1="12"
            y1="2"
            x2="12"
            y2="4.6"
            transform={`rotate(${d} 12 12)`}
          />
        ))}
      </svg>
    );
  if (kind === "rain")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...p}>
        <path d="M7 16a4 4 0 010-8 5 5 0 019.6-1A3.5 3.5 0 0117 16z" />
        <line x1="8" y1="19" x2="7" y2="22" />
        <line x1="12" y1="19" x2="11" y2="22" />
        <line x1="16" y1="19" x2="15" y2="22" />
      </svg>
    );
  if (kind === "snow")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...p}>
        <path d="M7 15a4 4 0 010-8 5 5 0 019.6-1A3.5 3.5 0 0117 15z" />
        <line x1="9" y1="19" x2="9" y2="19.5" />
        <line x1="13" y1="20" x2="13" y2="20.5" />
        <line x1="16" y1="19" x2="16" y2="19.5" />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...p}>
      <path d="M7 18a4.5 4.5 0 010-9 5.5 5.5 0 0110.5-1A4 4 0 0118 18z" />
    </svg>
  );
}

/* ============ DATE HELPERS ============ */
const DOW = ["Ня", "Да", "Мя", "Лх", "Пү", "Ба", "Бя"];
const MON = [
  "1-р",
  "2-р",
  "3-р",
  "4-р",
  "5-р",
  "6-р",
  "7-р",
  "8-р",
  "9-р",
  "10-р",
  "11-р",
  "12-р",
];
function buildDays() {
  const out = [];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    out.push({
      idx: i,
      date: d,
      dow: i === 0 ? "Өнөөдөр" : i === 1 ? "Маргааш" : DOW[d.getDay()],
      num: d.getDate(),
      mon: MON[d.getMonth()],
    });
  }
  return out;
}
const TIMES = [
  { id: "morning", t: "Өглөө", s: "09:00" },
  { id: "noon", t: "Үд", s: "12:00" },
  { id: "after", t: "Үдээс хойш", s: "15:00" },
  { id: "evening", t: "Орой", s: "18:00" },
];

/* matches Open-Meteo's local-time hourly keys, e.g. "2024-06-09T09:00" */
function hourKey(date, hour) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}T${String(hour).padStart(2, "0")}:00`;
}
/* real hourly reading when available, else interpolated from the day's min/max */
function hourlyAt(wx, dayWx, date, hour) {
  const real = wx && wx.hourly && wx.hourly[hourKey(date, hour)];
  if (real) return real;
  if (!dayWx) return null;
  const frac = hour <= 9 ? 0.25 : hour <= 12 ? 0.7 : hour <= 15 ? 0.9 : 0.55;
  return {
    temp: Math.round(dayWx.min + (dayWx.max - dayWx.min) * frac),
    code: dayWx.code,
  };
}

/* ============ scroll reveal hook ============ */
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll(".fade-up, .slide-side")];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.16 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ============ APP ============ */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/ {
  direction: "sage",
  accent: "auto",
  font: "classic",
  bloom: 1,
}; /*EDITMODE-END*/

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [quote, setQuote] = useState(0);
  const [place, setPlace] = useState(null);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(null);
  const [wx, setWx] = useState(null); // {temp, days:[{code,max,min,date}]}
  const [wxErr, setWxErr] = useState(false);
  const [done, setDone] = useState(false);
  const [notified, setNotified] = useState(false);
  const days = useRef(buildDays()).current;
  useReveal();

  /* apply theme vars */
  const dir = DIRECTIONS[t.direction] || DIRECTIONS.sage;
  const acc = ACCENTS[t.accent];
  const font = FONTS[t.font] || FONTS.classic;
  const themeVars = {
    ...dir.vars,
    ...(acc || {}),
    "--font-display": `"${font.display}"`,
    "--font-body": `"${font.body}"`,
    "--bloom": t.bloom,
  };

  /* live weather */
  useEffect(() => {
    let alive = true;
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=47.92&longitude=106.92" +
      "&current=temperature_2m,weather_code" +
      "&hourly=temperature_2m,weather_code" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
      "&timezone=Asia%2FUlaanbaatar&forecast_days=7";
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        if (!alive || !d.current) throw new Error("no data");
        const dd = d.daily;
        const hourly = {};
        if (d.hourly) {
          d.hourly.time.forEach((iso, i) => {
            hourly[iso] = {
              temp: Math.round(d.hourly.temperature_2m[i]),
              code: d.hourly.weather_code[i],
            };
          });
        }
        setWx({
          temp: Math.round(d.current.temperature_2m),
          code: d.current.weather_code,
          hourly,
          days: dd.time.map((iso, i) => ({
            date: new Date(iso),
            code: dd.weather_code[i],
            max: Math.round(dd.temperature_2m_max[i]),
            min: Math.round(dd.temperature_2m_min[i]),
          })),
        });
      })
      .catch(() => {
        if (!alive) return;
        setWxErr(true);
        // graceful mock fallback
        const base = buildDays();
        const codes = [0, 1, 3, 61, 2, 0, 71];
        setWx({
          temp: 6,
          code: 1,
          hourly: {},
          days: base.map((b, i) => ({
            date: b.date,
            code: codes[i],
            max: [8, 7, 5, 3, 9, 11, -2][i],
            min: [-3, -4, -6, -2, 0, 2, -9][i],
          })),
        });
      });
    return () => {
      alive = false;
    };
  }, []);

  const selDay = days[day];
  const dayWx = wx && wx.days[day] ? wx.days[day] : null;
  const dayCond = dayWx ? codeToWx(dayWx.code) : null;
  const selTime = TIMES.find((x) => x.id === time);

  const canCreate = place && selTime;
  const placeObj = PLACES.find((p) => p.id === place);

  const DAY_LINE = "Жаахан алхвал тархи цэлмэнэ.";
  const tip = !dayCond
    ? "Цаг агаарыг ачаалж байна…"
    : dayCond.icon === "rain"
      ? "Бага зэрэг бороо орох нь байна шүү."
      : dayCond.icon === "snow"
        ? "Цастай — дулаахан гутал, бээлий аваарай."
        : dayWx && dayWx.max < 0
          ? "Хүйтэн байна — зузаан дулаахан хувцаслаарай."
          : dayWx && dayWx.max < 10
            ? "Сэрүүхэн — гадуур цамц, ороолт авбал зүгээр."
            : "Wow, гоё өдөр байна, гаръя.";

  return (
    <div className="page" style={themeVars}>
      {/* dot nav */}
      <nav className="nav">
        {["hero", "san", "time", "wx", "event"].map((id) => (
          <a key={id} href={`#${id}`} aria-label={id}></a>
        ))}
      </nav>

      {/* ---------- HERO ---------- */}
      <section className="hero" id="hero">
        <CornerVine className="orn o-tl" />
        <CornerVine className="orn o-br" />
        <Bloom className="orn o-bloom1" />
        <Sprig className="orn o-bloom2" />
        <div className="wrap">
          <div className="eyebrow">Амьсгаа ав · стрессээ тайл</div>
          <h1 className="display">
            Сүүлийн үед жоохон
            <br />
            стресстэй байгаа юм чинь
            <br />
            <em>нэг уул</em> гарчих уу?
          </h1>
        </div>
      </section>

      {/* ---------- SUGGESTIONS ---------- */}
      <section className="sec" id="san">
        <div className="wrap">
          <div className="sec-head fade-up">
            <Branch className="orn branch" />
            <div className="kicker">МЭДЭЭЖ ГОЁ АМТТАНТАЙ</div>
            <h2 className="display">
              Уулан дээр гараад амттай  халуун юм ууя  
            </h2>
            <p></p>
          </div>
          <div className="photos">
            {PLACES.map((p, i) => (
              <figure
                key={p.id}
                className={
                  "photo-item slide-side " +
                  (i % 2 === 0 ? "from-left" : "from-right") +
                  (place === p.id ? " sel" : "")
                }
                onClick={() => setPlace(p.id)}
              >
                <div className={"photo" + (p.cut ? " diecut" : "")}>
                  <img src={p.img} alt={p.name} />
                </div>
                <figcaption>
                  {p.cat && <span className="cat">{p.cat}</span>}
                  <h3>{p.name}</h3>
                  {p.calm && <p className="serene">{p.calm}</p>}
                  <p className="desc">{p.line}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- DAY & TIME ---------- */}
      <section className="sec" id="time" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head fade-up">
            <Branch className="orn branch" />
            <div className="kicker">Хэзээ?</div>
            <h2 className="display">Хэзээ ч байж болон  би 24/7 завтай</h2>
            <p></p>
          </div>
          <div className="time-grid fade-up">
            <div className="joke-card">
              <Bloom className="orn jk-bloom" />
              <Sprig className="jk-sprig" />
              <div className="jk-label">
                Цаг агаар · {selDay.dow}, {selDay.num} {selDay.mon} сар
              </div>
              <div className="jk-wx">
                <WxIcon
                  kind={dayCond ? dayCond.icon : "cloud"}
                  size={52}
                  stroke="var(--accent)"
                />
                <div className="jk-wx-main">
                  <div className="jk-temp display">
                    {dayWx ? dayWx.max + "°" : "–"}
                  </div>
                  <div className="jk-cond">
                    {dayCond ? dayCond.mn : "Ачаалж байна…"}
                  </div>
                </div>
              </div>
              <p className="jk-text">{tip}</p>
            </div>
            <div className="panel">
              <div className="field-label">Өдөр</div>
              <div className="days">
                {days.map((d) => {
                  const dwx = wx && wx.days[d.idx] ? wx.days[d.idx] : null;
                  const dcond = dwx ? codeToWx(dwx.code) : null;
                  return (
                    <div
                      key={d.idx}
                      className={"day" + (day === d.idx ? " sel" : "")}
                      onClick={() => setDay(d.idx)}
                    >
                      <div className="dow">{d.dow}</div>
                      <div className="num display">{d.num}</div>
                      <div className="mon">{d.mon} сар</div>
                      <div className="day-wx">
                        <WxIcon
                          kind={dcond ? dcond.icon : "cloud"}
                          size={20}
                          stroke="currentColor"
                        />
                        <span>{dwx ? dwx.max + "°" : "–"}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="field-label" style={{ marginTop: 30 }}>
                Цаг
              </div>
              <div className="times">
                {TIMES.map((x) => {
                  const hwx = hourlyAt(
                    wx,
                    dayWx,
                    selDay.date,
                    parseInt(x.s, 10),
                  );
                  return (
                    <button
                      key={x.id}
                      className={"time" + (time === x.id ? " sel" : "")}
                      onClick={() => setTime(x.id)}
                    >
                      {x.t}
                      <small>
                        {x.s}
                        {hwx ? ` · ${hwx.temp}°` : ""}
                      </small>
                    </button>
                  );
                })}
              </div>
              <button
                className="go-btn"
                onClick={() => {
                  setDone(true);
                  setNotified(true);
                  fetch("https://formspree.io/f/xwvjojjl", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Accept: "application/json",
                    },
                    body: JSON.stringify({
                      "button clicked": "гаръя",
                      timestamp: new Date().toISOString(),
                      "page URL": window.location.href,
                      "user agent": navigator.userAgent,
                    }),
                  }).catch(() => {});
                }}
              >
                За, гарий! <span className="go-arrow">→</span>
              </button>
              <p className={"send-note" + (notified ? " show" : "")}>
                За, мэдэгдлээ 💌
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CONFIRMATION ---------- */}
      <div
        className={"overlay" + (done ? " on" : "")}
        onClick={(e) => {
          if (e.target.classList.contains("overlay")) setDone(false);
        }}
      >
        <div className="ov-card">
          <div className="ov-badge">
            <WxIcon kind="sun" size={38} stroke="var(--on-accent,#fff)" />
          </div>
          <h3 className="display">За, ойлголоо!</h3>
          <p>Дахиад өөр олон өдрүүд сонгож болно шүү.</p>
          <button
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={() => setDone(false)}
          >
            감사합니다
          </button>
        </div>
      </div>

      {/* ---------- TWEAKS ---------- */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Чиглэл" />
        <TweakSelect
          label="Сэтгэгдэл"
          value={t.direction}
          options={Object.keys(DIRECTIONS).map((k) => ({
            value: k,
            label: DIRECTIONS[k].label,
          }))}
          onChange={(v) => setTweak("direction", v)}
        />
        <TweakSection label="Гадаад төрх" />
        <TweakColor
          label="Онцлох өнгө"
          value={
            t.accent === "auto"
              ? acc
                ? acc["--accent"]
                : dir.vars["--accent"]
              : ACCENTS[t.accent]["--accent"]
          }
          options={[
            ACCENTS.sage["--accent"],
            ACCENTS.gold["--accent"],
            ACCENTS.terra["--accent"],
            ACCENTS.plum["--accent"],
          ]}
          onChange={(hex) => {
            const key = Object.keys(ACCENTS).find(
              (k) => ACCENTS[k] && ACCENTS[k]["--accent"] === hex,
            );
            setTweak("accent", key || "auto");
          }}
        />
        <TweakSelect
          label="Фонт"
          value={t.font}
          options={Object.keys(FONTS).map((k) => ({
            value: k,
            label: FONTS[k].label,
          }))}
          onChange={(v) => setTweak("font", v)}
        />
        <TweakSlider
          label="Цэцэг чимэглэл"
          value={t.bloom}
          min={0.6}
          max={1.5}
          step={0.05}
          onChange={(v) => setTweak("bloom", v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
