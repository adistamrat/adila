import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { SITE, NAV, ROOMS, DINING, PERKS, EVENTS, GALLERY, AM, POLICIES, REVIEWS } from "./data";

const Lang = createContext({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(Lang);
  return (s) => (lang === "am" && AM[s]) || s;
};
const wa = (msg) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`;
const tel = `tel:${SITE.phone.replace(/\s/g, "")}`;
const ext = { target: "_blank", rel: "noopener noreferrer" };

function Img({ src, alt, className = "" }) {
  // src can be one path or a list of paths: the next one is tried if a file is missing
  const list = (Array.isArray(src) ? src : [src]).filter(Boolean);
  const [i, setI] = useState(0);
  if (!list[i])
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt}>
        <span>A</span>
        <small>{alt}</small>
      </div>
    );
  return <img className={className} src={list[i]} alt={alt} loading="lazy" decoding="async" onError={() => setI(i + 1)} />;
}

function Modal({ onClose, label, children }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" aria-label="Close" onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  );
}

function Head({ title, text, stack }) {
  const t = useT();
  return (
    <div className={`head${stack ? " stack" : ""}`}>
      <h2>{t(title)}</h2>
      {text && <p>{t(text)}</p>}
    </div>
  );
}

function Price({ value }) {
  const t = useT();
  if (!value) return <p className="price ask">{t("Ask for today's rate")}</p>;
  return (
    <p className="price">
      <small>{t("From")}</small> <b>{Number(value).toLocaleString("en-US")}</b> {SITE.currency} <small>{t("per night")}</small>
    </p>
  );
}

const Chev = () => (
  <svg className="chev" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
);
const Cal = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
);

function Nav() {
  const t = useT();
  const { lang, setLang } = useContext(Lang);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("top");
  const refs = useRef({});
  const glow = useRef(null);
  const head = useRef(null);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // Which section is in the middle of the screen?
  useEffect(() => {
    const ids = ["top", "about", "rooms", "dining", "events", "gallery", "contact"];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  // Slide the glowing line under the active menu item
  const place = useCallback(() => {
    const g = glow.current, h = head.current;
    const key = active === "dining" || active === "events" ? "explore" : active;
    const el = refs.current[key];
    if (!g || !h) return;
    if (!el || el.offsetWidth === 0) { g.style.opacity = 0; return; }
    const a = el.getBoundingClientRect(), b = h.getBoundingClientRect();
    g.style.opacity = 1;
    g.style.width = `${a.width}px`;
    g.style.top = `${a.bottom - b.top + 8}px`;
    g.style.transform = `translateX(${a.left - b.left}px)`;
  }, [active]);
  useEffect(() => {
    place();
    window.addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [place, lang]);

  const close = () => setOpen(false);
  const on = (id) => (active === id ? "on" : "");
  const link = (x) => (
    <a key={x.id} className={on(x.id)} href={`#${x.id}`} ref={(el) => { refs.current[x.id] = el; }} onClick={close}>{t(x.label)}</a>
  );
  const dlink = (x) => <a key={x.id} href={`#${x.id}`} onClick={close}>{t(x.label)}</a>;
  const left = [{ id: "top", label: "Home" }, { id: "about", label: "About" }, { id: "rooms", label: "Rooms" }];
  const more = [{ id: "dining", label: "Dining" }, { id: "events", label: "Events" }];
  const right = [{ id: "gallery", label: "Gallery" }, { id: "contact", label: "Contact" }];
  const exploreOn = active === "dining" || active === "events" ? "on" : "";
  return (
    <header ref={head} className={`nav ${solid || open ? "solid" : ""}`}>
      <nav className="nav-l" aria-label="Main">{left.map(link)}</nav>
      <a className="logo" href="#top" onClick={close}>
        <b>Adila</b>
        <small>Hotel, Hossana</small>
      </a>
      <div className="nav-r">
        <nav aria-label="More">
          <div className="dd">
            <button type="button" className={exploreOn} aria-haspopup="true" ref={(el) => { refs.current.explore = el; }}>{t("Explore")} <Chev /></button>
            <div className="dd-menu">{more.map(dlink)}</div>
          </div>
          {right.map(link)}
        </nav>
        <button className="lang" onClick={() => setLang(lang === "en" ? "am" : "en")} aria-label="Change language">
          {lang === "en" ? "አማ" : "EN"}
        </button>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </div>
      <nav className={`drawer ${open ? "open" : ""}`} aria-label="Menu">{[...left, ...more, ...right].map(dlink)}</nav>
      <span className="glow" ref={glow} aria-hidden="true" />
    </header>
  );
}

function Hero() {
  const t = useT();
  const bg = useRef(null);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [vid, setVid] = useState(!reduced && !!SITE.heroVideo);
  const [ready, setReady] = useState(false);
  const [f, setF] = useState({ cin: "", cout: "", guests: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const today = new Date().toISOString().split("T")[0];
  useEffect(() => {
    if (reduced) return;
    const fn = () => {
      if (bg.current) bg.current.style.transform = `translateY(${Math.min(window.scrollY, 800) * 0.22}px) scale(1.08)`;
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [reduced]);
  const submit = (e) => {
    e.preventDefault();
    const msg = `Hello Adila Hotel, I would like to check availability.\nCheck-in: ${f.cin || "flexible"}\nCheck-out: ${f.cout || "flexible"}\nGuests: ${f.guests || "not specified"}`;
    window.open(wa(msg), "_blank", "noopener");
  };
  return (
    <section id="top" className="hero">
      <div className="hero-bg" ref={bg}>
        <Img src={SITE.hero} alt="Adila Hotel" />
        {vid && (
          <video
            className={`hero-vid ${ready ? "ready" : ""}`}
            src={SITE.heroVideo}
            poster={[].concat(SITE.hero)[0]}
            autoPlay muted loop playsInline preload="metadata"
            onCanPlay={() => setReady(true)}
            onError={() => setVid(false)}
            aria-hidden="true"
          />
        )}
      </div>
      <div className="hero-shade" />
      <div className="hero-center">
        <p className="stars">
          <span aria-hidden="true">★★★★★</span>
          <em>{SITE.rating ? `(${SITE.rating})` : t("Hossana, Ethiopia")}</em>
        </p>
        <h1>{t("A considered stay in the heart of Hossana.")}</h1>
        <a className="explore" href="#rooms">
          <span>{t("Explore now")}</span>
          <i><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6" /></svg></i>
        </a>
      </div>
      <form id="book" className="bookbar" onSubmit={submit}>
        <label className={`fld ${f.cin ? "has" : ""}`}>
          <input type="date" min={today} value={f.cin} onChange={set("cin")} aria-label={t("Arrival date")} />
          <span>{t("Arrival date")}</span><Cal />
        </label>
        <label className={`fld ${f.cout ? "has" : ""}`}>
          <input type="date" min={f.cin || today} value={f.cout} onChange={set("cout")} aria-label={t("Departure date")} />
          <span>{t("Departure date")}</span><Cal />
        </label>
        <label className="fld sel">
          <select value={f.guests} onChange={set("guests")} aria-label={t("Number of people")}>
            <option value="">{t("Number of people")}</option>
            {["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"].map((g) => <option key={g} value={g}>{t(g)}</option>)}
          </select>
          <Chev />
        </label>
        <button className="btn gold" type="submit">{t("Book your stay")}</button>
      </form>
    </section>
  );
}

function Welcome() {
  const t = useT();
  return (
    <section id="about" className="welcome">
      <div className="wrap about">
        <Img src={SITE.about} alt="Adila Hotel" className="about-img" />
        <div className="about-copy">
          <h2>{t("More than a place to sleep.")}</h2>
          <p>{t("Adila Hotel brings accommodation, dining and event experiences together in one convenient destination in Hossana. Whether you are visiting for business, travelling through Ethiopia, or celebrating with family, we plan every detail so your time with us is comfortable and unhurried.")}</p>
          <a className="textlink" href="#contact">{t("Talk to our team")}</a>
        </div>
      </div>
      <div className="wrap perks">
        {PERKS.map((p) => (
          <div key={p.t}>
            <h3>{t(p.t)}</h3>
            <p>{t(p.d)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Rooms() {
  const t = useT();
  const [open, setOpen] = useState(null);
  const guests = (n) => `${t("Up to")} ${n} ${t("guests")}`;
  const r = open !== null ? ROOMS[open] : null;
  const book = (x) => wa(`Hello Adila Hotel, I would like to book a ${x.name}.`);
  return (
    <section id="rooms" className="light">
      <div className="wrap">
        <Head title="Rooms designed for comfort." text="Practical, comfortable accommodation for business trips, family visits and longer journeys." />
        <div className="grid3">
          {ROOMS.map((x, i) => (
            <article className="card" key={x.name}>
              <Img src={x.img} alt={x.name} className="card-img" />
              <div className="card-body">
                <h3>{t(x.name)}</h3>
                <p className="facts"><span>{t(x.bed)}</span><span>{guests(x.sleeps)}</span></p>
                <Price value={x.price} />
                <p>{t(x.text)}</p>
                <ul>{x.perks.slice(0, 4).map((k) => <li key={k}>{t(k)}</li>)}</ul>
                <div className="row">
                  <button className="btn line" onClick={() => setOpen(i)}>{t("View details")}</button>
                  <a className="btn dark" href={book(x)} {...ext}>{t("Request availability")}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {r && (
        <Modal label={r.name} onClose={() => setOpen(null)}>
          <Img src={r.img} alt={r.name} className="modal-img" />
          <div className="modal-body">
            <h3>{t(r.name)}</h3>
            <p className="facts"><span>{t(r.bed)}</span><span>{guests(r.sleeps)}</span></p>
            <Price value={r.price} />
            <p>{t(r.text)}</p>
            <h4>{t("Facilities")}</h4>
            <ul className="fac">{r.perks.map((k) => <li key={k}>{t(k)}</li>)}</ul>
            <a className="btn gold" href={book(r)} {...ext}>{t("Book this room")}</a>
          </div>
        </Modal>
      )}
    </section>
  );
}

function Dining() {
  const t = useT();
  return (
    <section id="dining">
      <div className="wrap">
        <Head stack title="Good food. Easy atmosphere." text="From your first coffee to a late dinner with friends, there is a table for every mood." />
        <div className="grid2">
          {DINING.map((d) => (
            <article className="tile" key={d.name}>
              <Img src={d.img} alt={d.name} />
              <div className="tile-cap">
                <h3>{t(d.name)}</h3>
                <p>{t(d.text)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  const t = useT();
  return (
    <section id="events" className="light cream">
      <div className="wrap">
        <Head stack title="Spaces for moments that matter." text="Professional meetings, weddings and celebrations, planned with you from the first call." />
        <div className="grid3">
          {EVENTS.map((e) => (
            <article className="card" key={e.name}>
              <Img src={e.img} alt={e.name} className="card-img" />
              <div className="card-body">
                <h3>{t(e.name)}</h3>
                <p>{t(e.text)}</p>
                <a className="btn line" href={wa(`Hello Adila Hotel, I would like to enquire about ${e.name.toLowerCase()}.`)} {...ext}>{t("Make an enquiry")}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const t = useT();
  const cats = ["All", "Rooms", "Dining", "Events"];
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState(null);
  const touch = useRef(0);
  const items = GALLERY.filter((g) => cat === "All" || g.cat === cat);
  useEffect(() => {
    if (sel === null) return;
    const k = (e) => {
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight") setSel((s) => (s + 1) % items.length);
      if (e.key === "ArrowLeft") setSel((s) => (s - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [sel, items.length]);
  return (
    <section id="gallery">
      <div className="wrap">
        <Head title="See Adila for yourself." text="Rooms, tables and halls as our guests find them." />
        <div className="tabs" role="tablist">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{t(c)}</button>
          ))}
        </div>
        <div className="gal">
          {items.map((g, i) => (
            <button key={g.src} className="gal-item" onClick={() => setSel(i)} aria-label={`Open ${g.alt}`}>
              <Img src={g.src} alt={g.alt} />
            </button>
          ))}
        </div>
      </div>
      {sel !== null && items[sel] && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={items[sel].alt} onClick={() => setSel(null)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) setSel((v) => (v + (d < 0 ? 1 : -1) + items.length) % items.length); }}>
          <button className="lb-x" aria-label="Close">×</button>
          <button className="lb-n prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setSel((sel - 1 + items.length) % items.length); }}>‹</button>
          <div onClick={(e) => e.stopPropagation()}>
            <Img src={items[sel].src} alt={items[sel].alt} className="lb-img" />
            <p>{items[sel].alt}</p>
          </div>
          <button className="lb-n next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setSel((sel + 1) % items.length); }}>›</button>
        </div>
      )}
    </section>
  );
}

function Reviews() {
  const t = useT();
  return (
    <section className="light">
      <div className="wrap">
        <h2 className="rev-title">{t("What guests remember.")}</h2>
        <div className="reviews">
          {REVIEWS.map((r) => (
            <figure className="review" key={r.name}>
              <div className="rev-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>{"★".repeat(r.stars)}</div>
              <blockquote>“{r.text}”</blockquote>
              <figcaption>
                <b>{r.name}</b>
                <span>{r.stay}</span>
                {r.sample && <em>{t("Sample review")}</em>}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="rev-cta">
          <a className="btn line" href={wa("Hello Adila Hotel, I would like to share my feedback.")} {...ext}>{t("Share your stay")}</a>
        </div>
      </div>
    </section>
  );
}

function Enquiry() {
  const t = useT();
  const [st, setSt] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSt("sending");
    try {
      const r = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!r.ok) throw new Error("bad response");
      form.reset();
      setSt("done");
    } catch {
      setSt("error");
    }
  };
  return (
    <form className="enq" name="enquiry" method="POST" onSubmit={submit}>
      <h3>{t("Send an enquiry")}</h3>
      <input type="hidden" name="form-name" value="enquiry" />
      <p className="hp"><label>Leave empty<input name="bot-field" tabIndex="-1" autoComplete="off" /></label></p>
      <label>{t("Name")}<input name="name" required autoComplete="name" /></label>
      <label>{t("Phone or email")}<input name="contact" required autoComplete="email" /></label>
      <label>{t("Message")}<textarea name="message" rows="4" required /></label>
      <button className="btn gold" type="submit" disabled={st === "sending"}>{st === "sending" ? t("Sending…") : t("Send message")}</button>
      {st === "done" && <p className="ok" role="status">{t("Thank you. We will reply soon.")}</p>}
      {st === "error" && <p className="bad" role="alert">{t("Could not send your message. Please call us or use WhatsApp.")}</p>}
    </form>
  );
}

const Ico = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const IPhone = () => <Ico><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Ico>;
const IMail = () => <Ico><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Ico>;
const IPin = () => <Ico><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Ico>;
const IGo = () => <Ico><path d="M9 6l6 6-6 6" /></Ico>;

function Contact() {
  const t = useT();
  return (
    <section id="contact">
      <div className="wrap split">
        <div className="contact-intro">
          <h2>{t("Let's plan your stay.")}</h2>
          <p className="muted">{t("Contact us directly for room availability, current rates, group bookings, meetings and event enquiries.")}</p>
          <a className="btn pill" href={wa("Hello Adila Hotel, I have a question.")} {...ext}>{t("Chat on WhatsApp")}</a>
        </div>
        <div className="cards">
          <a className="ccard" href={tel}>
            <span className="cicon"><IPhone /></span>
            <span><small>{t("Phone")}</small><b>{SITE.phone}</b></span>
            <span className="go"><IGo /></span>
          </a>
          <a className="ccard" href={`mailto:${SITE.email}`}>
            <span className="cicon"><IMail /></span>
            <span><small>{t("Email")}</small><b>{SITE.email}</b></span>
            <span className="go"><IGo /></span>
          </a>
          <a className="ccard" href={SITE.map} {...ext}>
            <span className="cicon"><IPin /></span>
            <span><small>{t("Visit us")}</small><b>{t(SITE.city)}</b><small>{SITE.plus} · {t("Get directions")}</small></span>
            <span className="go"><IGo /></span>
          </a>
        </div>
      </div>
      <div className="wrap contact-grid">
        <Enquiry />
        <div className="mapbox">
          <iframe className="map" title="Adila Hotel on Google Maps" src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a className="map-chip" href={SITE.map} {...ext}><IPin /> {t("Get directions")}</a>
        </div>
      </div>
    </section>
  );
}

function Footer({ onPolicy }) {
  const t = useT();
  const socials = Object.entries(SITE.social).filter(([, u]) => u);
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <a className="logo" href="#top"><b>Adila</b><small>Hotel, Hossana</small></a>
          <p>{t("A calm, well-run hotel in the heart of Hossana for guests, diners and celebrations.")}</p>
          {socials.length > 0 && (
            <div className="social">{socials.map(([n, u]) => <a key={n} href={u} {...ext}>{n}</a>)}</div>
          )}
        </div>
        <nav aria-label="Footer">
          <h4>{t("Explore")}</h4>
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{t(n.label)}</a>)}
        </nav>
        <div className="foot-contact">
          <h4>{t("Contact")}</h4>
          <a href={tel}>{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>{t(SITE.city)} ({SITE.plus})</span>
        </div>
      </div>
      <div className="wrap foot-legal">
        <div className="foot-left">
          <p>© {new Date().getFullYear()} Adila Hotel. {t("All rights reserved.")}</p>
          <p className="credit">{t("Developed by")} <a href={SITE.credit.url} {...ext}>{SITE.credit.name}</a></p>
        </div>
        <div>
          {Object.keys(POLICIES).map((k) => <button key={k} onClick={() => onPolicy(k)}>{t(POLICIES[k].title)}</button>)}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("adila-lang") || "en"; } catch { return "en"; }
  });
  const [policy, setPolicy] = useState(null);
  const [fab, setFab] = useState(true);
  useEffect(() => {
    document.documentElement.lang = lang === "am" ? "am" : "en";
    try { localStorage.setItem("adila-lang", lang); } catch { /* storage unavailable */ }
  }, [lang]);
  // Hide the floating WhatsApp bar while the booking form or contact form is on screen
  useEffect(() => {
    const seen = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
      setFab(seen.size === 0);
    });
    ["book", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const t = (s) => (lang === "am" && AM[s]) || s;
  return (
    <Lang.Provider value={{ lang, setLang }}>
      <Nav />
      <main>
        <Hero />
        <Welcome />
        <Rooms />
        <Dining />
        <Events />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer onPolicy={setPolicy} />
      {policy && (
        <Modal label={POLICIES[policy].title} onClose={() => setPolicy(null)}>
          <div className="modal-body">
            <h3>{t(POLICIES[policy].title)}</h3>
            {POLICIES[policy].body.map((x, i) => <p key={i}>{x}</p>)}
          </div>
        </Modal>
      )}
      <a className={`fab ${fab ? "" : "off"}`} href={wa("Hello Adila Hotel, I would like to book a stay.")} {...ext}>{t("Book on WhatsApp")}</a>
    </Lang.Provider>
  );
}
