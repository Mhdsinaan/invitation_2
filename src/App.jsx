import { useEffect, useState } from "react";
import "./index.css";

// ---- Edit your wedding details here ----
const W = {
  groomEn: "Nihal",
  brideEn: "Fathima",
  groomAr: "نهال",
  brideAr: "فاطمة",
  dateText: "21 March 2027",
  weekday: "Sunday",
  timeText: "Evening 5.30 – 9.00 PM",
  startsAt: "2027-03-21T17:30:00+05:30", // used for the countdown
  groom: { name: "Nihal Abdulla", parents: "Son of Mr. Abdulla K. & Mrs. Safiya", place: "Malappuram" },
  bride: { name: "Fathima Shirin", parents: "Daughter of Mr. Basheer P. & Mrs. Ramla", place: "Kozhikode" },
  venue: { name: "Al Noor Auditorium", address: "Kottakkal Road, Malappuram, Kerala", note: "Free parking available on site", map: "https://maps.google.com/?q=Malappuram" },
  program: [["5:30 PM", "Guests arrive"], ["6:00 PM", "Nikah ceremony"], ["7:00 PM", "Dinner and blessings"]],
  whatsapp: "910000000000", // country code + number, no + or spaces
};
// ----------------------------------------

function useCountdown(iso) {
  const target = new Date(iso).getTime();
  const calc = () => Math.floor(Math.max(0, target - Date.now()) / 1000);
  const [s, setS] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setS(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor((s % 86400) / 3600)],
    ["Minutes", Math.floor((s % 3600) / 60)],
    ["Seconds", s % 60],
  ];
}

function Cover({ open, onOpen }) {
  return (
    <div id="cover" className={open ? "open" : ""} aria-hidden={open}>
      <svg className="pat" aria-hidden="true">
        <defs>
          <pattern id="p" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M30 4l6 14 14-6-6 14 14 6-14 6 6 14-14-6-6 14-6-14-14 6 6-14-14-6 14-6-6-14 14 6z" fill="none" stroke="#dcb96b" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#p)" />
      </svg>
      <div>
        <p className="bism ar">بسم الله الرحمن الرحيم</p>
        <p className="sal ar">السلام عليكم ورحمة الله وبركاته</p>
        <svg className="moon" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M44 8a26 26 0 1 0 0 48 21 21 0 1 1 0-48z" fill="#dcb96b" />
          <path d="M50 18l2 5 5 .5-4 3.5 1.2 5-4.2-2.8-4.2 2.8 1.2-5-4-3.5 5-.5z" fill="#dcb96b" />
        </svg>
        <p className="inv">YOU ARE INVITED TO THE WEDDING OF</p>
        <h1 className="nm"><span className="ar">{W.groomAr}</span><i>&amp;</i><span className="ar">{W.brideAr}</span></h1>
        <button className="btn" type="button" onClick={onOpen}>Open invitation</button>
        <p className="hint">{W.groomEn} &amp; {W.brideEn} · {W.dateText}</p>
      </div>
    </div>
  );
}

function Orn() { return <span className="orn">◆ ◆ ◆</span>; }

function Rsvp() {
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ name: "", guests: "1", attending: "Yes, InshaAllah" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const m = `Assalamu alaikum! This is ${f.name}. ${f.attending}. Guests: ${f.guests}.`;
    setDone(true);
    window.open(`https://wa.me/${W.whatsapp}?text=${encodeURIComponent(m)}`, "_blank", "noopener");
  };
  return (
    <form onSubmit={submit}>
      <label htmlFor="n">Your name</label>
      <input id="n" required autoComplete="name" value={f.name} onChange={set("name")} />
      <label htmlFor="g">Number of guests</label>
      <select id="g" value={f.guests} onChange={set("guests")}>
        {["1", "2", "3", "4", "5 or more"].map((o) => <option key={o}>{o}</option>)}
      </select>
      <label htmlFor="a">Attending</label>
      <select id="a" value={f.attending} onChange={set("attending")}>
        <option>Yes, InshaAllah</option>
        <option>Sorry, we can’t make it</option>
      </select>
      <p><button className="btn" type="submit">Reply on WhatsApp</button></p>
      {done && <p className="ok" style={{ display: "block" }}>JazakAllah khair!</p>}
    </form>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const cd = useCountdown(W.startsAt);

  useEffect(() => {
    document.body.classList.toggle("lock", !open);
    if (open) {
      const id = setTimeout(() => { setHidden(true); window.scrollTo(0, 0); }, 1200);
      return () => clearTimeout(id);
    }
  }, [open]);

  return (
    <>
      {!hidden && <Cover open={open} onOpen={() => setOpen(true)} />}

      <main>
        <section>
          <Orn />
          <p className="quote">
            “And among His signs is that He created for you partners from yourselves, so you may find comfort in them, and placed love and mercy between you.”
            <br /><small style={{ font: "14px Jost,sans-serif", fontStyle: "normal" }}>Surah Ar-Rum 30:21 (paraphrased)</small>
          </p>
        </section>

        <section>
          <h2>With the blessings of Almighty Allah</h2>
          <Orn />
          <p className="names">{W.groomEn} <span>&amp;</span> {W.brideEn}</p>
          <p style={{ color: "var(--soft)" }}>Together with their families, request the pleasure of your company at their wedding.</p>
          <div className="fam">
            {[["The groom", W.groom], ["The bride", W.bride]].map(([t, p]) => (
              <div className="card" key={t}><h3>{t}</h3><p><b>{p.name}</b></p><p>{p.parents}</p><p>{p.place}</p></div>
            ))}
          </div>
        </section>

        <section>
          <h2>Save the date</h2>
          <Orn />
          <div className="date">
            <div>{W.weekday}<small>Day</small></div>
            <div>{W.dateText.split(" ").slice(0, 2).join(" ")}<small>Date</small></div>
            <div>{W.dateText.split(" ")[2]}<small>Year</small></div>
          </div>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, margin: 0 }}>{W.timeText}</p>
          <div className="cd" aria-label="Countdown">
            {cd.map(([label, v]) => <div key={label}><b>{v}</b><span>{label}</span></div>)}
          </div>
          <ul className="tl">
            {W.program.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
          </ul>
        </section>

        <section>
          <h2>Venue</h2>
          <Orn />
          <div className="card" style={{ maxWidth: 460, margin: "0 auto" }}>
            <h3>{W.venue.name}</h3><p>{W.venue.address}</p><p>{W.venue.note}</p>
            <a className="btn" href={W.venue.map} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </section>

        <section>
          <h2>Will you join us?</h2>
          <Orn />
          <Rsvp />
        </section>
      </main>

      <footer>
        <p className="ar">جزاكم الله خيرا</p>
        <p>We look forward to celebrating with you.</p>
        <p style={{ opacity: 0.7, fontSize: 14 }}>{W.groomEn} &amp; {W.brideEn} · {W.dateText}</p>
      </footer>
    </>
  );
}
