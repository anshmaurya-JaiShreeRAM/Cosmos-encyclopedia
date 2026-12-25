
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

type Entry = {
  title: string;
  category: string;
  description: string;
  facts: string[];
  tag: string;
  icon: string;
};

const entries: Entry[] = [
  {
    title: "Apollo 11",
    category: "Missions",
    description: "The first crewed mission to land humans on the Moon and return them safely to Earth.",
    facts: ["Agency: NASA", "Landing: 20 July 1969", "Crew: Neil Armstrong, Buzz Aldrin and Michael Collins"],
    tag: "Lunar exploration",
    icon: "🚀"
  },
  {
    title: "Voyager 1",
    category: "Spacecraft",
    description: "A robotic spacecraft exploring the outer Solar System and interstellar space.",
    facts: ["Launched: 5 September 1977", "Agency: NASA", "Destination: Interstellar space"],
    tag: "Deep space",
    icon: "🛰️"
  },
  {
    title: "James Webb Space Telescope",
    category: "Observatories",
    description: "A space observatory studying the early universe, distant galaxies, stars and exoplanets.",
    facts: ["Launched: 25 December 2021", "Orbit: Sun–Earth L2 region", "Partnership: NASA, ESA and CSA"],
    tag: "Astronomy",
    icon: "🔭"
  },
  {
    title: "Mars Perseverance",
    category: "Rovers",
    description: "A robotic rover investigating Martian geology and searching for signs of ancient microbial life.",
    facts: ["Landing: 18 February 2021", "Agency: NASA", "Companion: Ingenuity helicopter"],
    tag: "Mars exploration",
    icon: "🔴"
  },
  {
    title: "Sputnik 1",
    category: "Milestones",
    description: "The first artificial satellite to orbit Earth, beginning the Space Age.",
    facts: ["Launched: 4 October 1957", "Country: Soviet Union", "Orbit: Low Earth orbit"],
    tag: "First satellite",
    icon: "🌍"
  },
  {
    title: "International Space Station",
    category: "Spacecraft",
    description: "A permanently crewed orbital laboratory built through international cooperation.",
    facts: ["First module launched: 1998", "Orbit: Low Earth orbit", "Purpose: Research and technology"],
    tag: "Human spaceflight",
    icon: "🌌"
  },
  {
    title: "Hubble Space Telescope",
    category: "Observatories",
    description: "A space telescope whose observations have transformed our understanding of the universe.",
    facts: ["Launched: 24 April 1990", "Orbit: Low Earth orbit", "Mission: NASA and ESA"],
    tag: "Space telescope",
    icon: "✨"
  },
  {
    title: "Chandrayaan-3",
    category: "Missions",
    description: "India's mission that achieved a successful soft landing near the Moon's south polar region.",
    facts: ["Landing: 23 August 2023", "Agency: ISRO", "Components: Vikram lander and Pragyan rover"],
    tag: "Lunar exploration",
    icon: "🌙"
  }
];

const categories = [
  "All",
  "Missions",
  "Spacecraft",
  "Rovers",
  "Observatories",
  "Milestones"
];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Entry | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return entries.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const searchable = [
        item.title,
        item.category,
        item.description,
        item.tag,
        ...item.facts
      ].join(" ").toLowerCase();

      return matchesCategory && (!search || searchable.includes(search));
    });
  }, [query, category]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <style>{`
        :root {
          color-scheme: dark;
          --bg: #050816;
          --panel: #0b142b;
          --cyan: #6be7ff;
          --text: #edf5ff;
          --muted: #9aabc8;
          --line: rgba(145,184,255,.15);
        }

        * { box-sizing: border-box; }

        html {
          scroll-behavior: smooth;
          background: var(--bg);
        }

        body {
          margin: 0;
          background: var(--bg);
          color: var(--text);
          font-family: 'Exo 2', Arial, sans-serif;
        }

        button, input { font: inherit; }
        button, a { -webkit-tap-highlight-color: transparent; }
        a { color: inherit; text-decoration: none; }

        .app-shell {
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 80% 10%, rgba(52,80,170,.12), transparent 35%),
            var(--bg);
        }

        .topbar {
          height: 82px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--line);
          position: relative;
          z-index: 10;
          background: rgba(5,10,24,.92);
          backdrop-filter: blur(15px);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-mark {
          font-size: 30px;
          color: var(--cyan);
          text-shadow: 0 0 20px var(--cyan);
        }

        .brand-name {
          display: block;
          font: 800 17px Orbitron, sans-serif;
          letter-spacing: 3px;
        }

        .brand-sub {
          display: block;
          font-size: 9px;
          letter-spacing: 4px;
          color: var(--muted);
          margin-top: 4px;
        }

        .nav {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .nav a {
          font-size: 13px;
          color: #b9c8e2;
          transition: color .2s;
        }

        .nav a:hover { color: var(--cyan); }

        .menu {
          display: none;
          background: transparent;
          color: white;
          border: 1px solid var(--line);
          border-radius: 8px;
          padding: 8px 12px;
          cursor: pointer;
        }

        .hero {
          position: relative;
          padding: 105px 9% 95px;
          min-height: 530px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
        }

        .eyebrow, .section-kicker {
          color: var(--cyan);
          font: 600 10px Orbitron, sans-serif;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        h1 {
          max-width: 760px;
          font: 800 clamp(38px,6.2vw,76px) Orbitron, sans-serif;
          letter-spacing: -3px;
          line-height: 1.15;
          margin: 22px 0;
          position: relative;
          z-index: 1;
        }

        .gradient {
          background: linear-gradient(100deg,#6be7ff,#8294ff,#d3a8ff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero-copy {
          color: var(--muted);
          max-width: 570px;
          font-size: 16px;
          line-height: 1.8;
          position: relative;
          z-index: 1;
        }

        .hero-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 28px;
          position: relative;
          z-index: 1;
        }

        .primary, .secondary {
          display: inline-block;
          padding: 14px 21px;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 700;
          transition: transform .2s;
        }

        .primary {
          color: #06101d;
          background: linear-gradient(110deg,var(--cyan),#a4caff);
          box-shadow: 0 0 25px rgba(107,231,255,.16);
        }

        .secondary {
          border: 1px solid var(--line);
          color: #d8e5fb;
        }

        .primary:hover, .secondary:hover {
          transform: translateY(-3px);
        }

        .orbit-art {
          position: absolute;
          right: 8%;
          top: 50%;
          transform: translateY(-50%);
          width: 340px;
          height: 340px;
          border: 1px solid rgba(107,231,255,.2);
          border-radius: 50%;
          display: grid;
          place-items: center;
          pointer-events: none;
        }

        .orbit-art:before, .orbit-art:after {
          content: "";
          position: absolute;
          border: 1px solid rgba(107,231,255,.12);
          border-radius: 50%;
        }

        .orbit-art:before { inset: 35px; }
        .orbit-art:after { inset: 75px; }

        .planet {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          background:
            radial-gradient(circle at 30% 25%,#b4eaff,#4974b9 30%,#142a54 70%,#080e20);
          box-shadow: 0 0 45px rgba(86,175,255,.35), inset -20px -10px 30px #030817;
        }

        .stats {
          margin: 0 9% 85px;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          border: 1px solid var(--line);
          border-radius: 12px;
          background: rgba(12,23,46,.55);
        }

        .stat {
          padding: 25px 30px;
          border-right: 1px solid var(--line);
        }

        .stat:last-child { border-right: 0; }

        .stat strong {
          display: block;
          font: 700 25px Orbitron, sans-serif;
          color: var(--cyan);
          margin-bottom: 8px;
        }

        .stat span {
          color: var(--muted);
          font-size: 12px;
        }

        .section { padding: 20px 9% 75px; }

        .section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 32px;
        }

        .section h2, .mission-band h2 {
          font: 700 clamp(23px,3vw,32px) Orbitron, sans-serif;
          margin: 12px 0 0;
          line-height: 1.4;
        }

        .section-desc {
          max-width: 390px;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        .search-wrap { margin-bottom: 22px; }

        .search {
          width: 100%;
          padding: 16px 19px;
          border-radius: 8px;
          border: 1px solid var(--line);
          outline: none;
          color: white;
          background: #0b1428;
          font-size: 14px;
          transition: border .2s, box-shadow .2s;
        }

        .search:focus {
          border-color: var(--cyan);
          box-shadow: 0 0 0 3px rgba(107,231,255,.08);
        }

        .filters {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 27px;
        }

        .filter {
          background: #0b1428;
          border: 1px solid var(--line);
          color: #aebdd7;
          padding: 9px 15px;
          border-radius: 30px;
          cursor: pointer;
          font-size: 12px;
          transition: .2s;
        }

        .filter:hover, .filter.active {
          background: rgba(107,231,255,.1);
          border-color: var(--cyan);
          color: var(--cyan);
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 17px;
        }

        .entry {
          min-height: 220px;
          padding: 23px;
          border: 1px solid var(--line);
          border-radius: 11px;
          background: linear-gradient(145deg,rgba(16,29,57,.85),rgba(8,16,34,.9));
          transition: transform .25s,border-color .25s,box-shadow .25s;
          display: flex;
          flex-direction: column;
        }

        .entry:hover {
          transform: translateY(-5px);
          border-color: rgba(107,231,255,.4);
          box-shadow: 0 15px 35px rgba(0,0,0,.2);
        }

        .entry-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .entry-icon { font-size: 25px; }

        .entry-tag {
          display: inline-block;
          border: 1px solid rgba(107,231,255,.2);
          color: var(--cyan);
          padding: 5px 9px;
          border-radius: 20px;
          font-size: 10px;
        }

        .entry h3 {
          font: 600 15px Orbitron, sans-serif;
          line-height: 1.5;
          margin: 22px 0 10px;
        }

        .entry p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.7;
          margin: 0 0 18px;
        }

        .entry-link {
          background: transparent;
          border: 0;
          color: var(--cyan);
          cursor: pointer;
          padding: 8px 0 0;
          font-size: 12px;
          font-weight: 700;
          text-align: left;
          margin-top: auto;
        }

        .entry-link span { margin-left: 5px; }

        .empty-state {
          grid-column: 1/-1;
          padding: 55px 20px;
          text-align: center;
          border: 1px dashed var(--line);
          border-radius: 12px;
          color: var(--muted);
        }

        .empty-state > span {
          color: var(--cyan);
          font-size: 30px;
        }

        .empty-state h3 {
          color: white;
          font-family: Orbitron, sans-serif;
        }

        .mission-band {
          margin: 15px 9% 80px;
          padding: 35px 40px;
          border: 1px solid rgba(107,231,255,.2);
          border-radius: 13px;
          background:
            radial-gradient(ellipse at 90% 50%,rgba(67,119,210,.2),transparent 45%),
            #0a1429;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
        }

        .mission-band h2 {
          font-size: 20px;
          margin: 13px 0 9px;
        }

        .mission-band p {
          color: #aab8d2;
          font-size: 13px;
          margin: 0;
          line-height: 1.6;
          max-width: 680px;
        }

        .about { padding: 0 9% 85px; }

        .about-panel {
          padding: 30px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: rgba(12,23,46,.45);
        }

        .about-panel p {
          max-width: 850px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .footer {
          padding: 25px 9%;
          border-top: 1px solid var(--line);
          display: flex;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
          color: #8393af;
          font-size: 11px;
          letter-spacing: .5px;
        }

        .footer strong {
          color: #dceaff;
          font-weight: 600;
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 30;
          background: rgba(0,0,0,.72);
          display: grid;
          place-items: center;
          padding: 20px;
        }

        .modal {
          width: min(560px,100%);
          max-height: 85vh;
          overflow: auto;
          padding: 30px;
          border: 1px solid rgba(107,231,255,.3);
          border-radius: 14px;
          background: #0b142b;
          box-shadow: 0 25px 90px rgba(0,0,0,.55);
        }

        .modal-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
        }

        .modal-icon { font-size: 32px; }

        .modal-close {
          background: transparent;
          border: 1px solid var(--line);
          color: white;
          border-radius: 7px;
          padding: 7px 11px;
          cursor: pointer;
        }

        .modal h2 {
          font: 700 22px Orbitron, sans-serif;
          margin: 18px 0 10px;
        }

        .modal p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .modal ul {
          padding-left: 20px;
          color: #d4e2f8;
          line-height: 2;
          font-size: 13px;
        }

        .modal-category {
          color: var(--cyan);
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        @media(max-width:900px) {
          .orbit-art { right: -90px; opacity: .45; }
          .grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .hero { padding-right: 7%; }
          .stats { margin-left: 7%; margin-right: 7%; }
          .section { padding-left: 7%; padding-right: 7%; }
        }

        @media(max-width:640px) {
          .topbar { height: 72px; padding: 0 6%; }
          .brand-name { font-size: 14px; letter-spacing: 2px; }
          .brand-sub { font-size: 8px; letter-spacing: 2px; }
          .menu { display: block; }

          .nav {
            display: none;
            position: absolute;
            top: 71px;
            left: 0;
            right: 0;
            padding: 20px 6%;
            background: #081126;
            border-bottom: 1px solid var(--line);
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }

          .nav.open { display: flex; }
          .hero { min-height: 500px; padding: 85px 7% 70px; }
          .orbit-art { width: 240px; height: 240px; right: -110px; top: 35%; opacity: .3; }
          .planet { width: 95px; height: 95px; }
          h1 { font-size: clamp(35px,11vw,54px); letter-spacing: -2px; }
          .hero-copy { font-size: 14px; }

          .stats {
            margin: 0 7% 65px;
            grid-template-columns: 1fr;
          }

          .stat {
            border-right: 0;
            border-bottom: 1px solid var(--line);
            padding: 19px 23px;
          }

          .stat:last-child { border-bottom: 0; }
          .section { padding: 15px 7% 60px; }
          .section-head { display: block; }
          .section-desc { margin-top: 15px; }
          .grid { grid-template-columns: 1fr; }
          .entry { min-height: 195px; }

          .mission-band {
            margin: 5px 7% 60px;
            padding: 25px;
            display: block;
          }

          .mission-band .primary { margin-top: 20px; }
          .about { padding: 0 7% 60px; }
          .about-panel { padding: 23px; }
          .footer { padding: 22px 7%; }
          .modal { padding: 23px; }
        }

        @media(prefers-reduced-motion:reduce) {
          *,*::before,*::after {
            scroll-behavior: auto !important;
            transition: none !important;
          }
        }
      `}</style>

      <header className="topbar">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Cosmos Encyclopedia home"
        >
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>
            <span className="brand-name">COSMOS</span>
            <span className="brand-sub">ENCYCLOPEDIA</span>
          </span>
        </a>

        <button
          className="menu"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          className={`nav${menuOpen ? " open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#explore" onClick={closeMenu}>Explore</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="orbit-art" aria-hidden="true">
            <div className="planet" />
          </div>

          <div className="eyebrow">A journey beyond Earth</div>

          <h1>
            Explore the <span className="gradient">infinite</span> universe.
          </h1>

          <p className="hero-copy">
            Discover the missions, machines and breakthroughs that shaped
            humanity's journey into space. A gateway to the story of
            exploration beyond our world.
          </p>

          <div className="hero-actions">
            <a className="primary" href="#explore">
              Explore the archive&nbsp; ↗
            </a>
            <a className="secondary" href="#about">
              About this project
            </a>
          </div>
        </section>

        <section className="stats" aria-label="Archive overview">
          <div className="stat">
            <strong>1957</strong>
            <span>Beginning of the Space Age</span>
          </div>
          <div className="stat">
            <strong>∞</strong>
            <span>Questions still waiting to be answered</span>
          </div>
          <div className="stat">
            <strong>1</strong>
            <span>Shared home: planet Earth</span>
          </div>
        </section>

        <section className="section" id="explore">
          <div className="section-head">
            <div>
              <div className="section-kicker">THE KNOWLEDGE ARCHIVE</div>
              <h2>Explore the cosmos</h2>
            </div>
            <p className="section-desc">
              Search the archive and discover landmark missions, spacecraft,
              observatories and moments in space history.
            </p>
          </div>

          <div className="search-wrap">
            <input
              className="search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search missions, spacecraft, agencies..."
              aria-label="Search the archive"
            />
          </div>

          <div className="filters" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter${category === item ? " active" : ""}`}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid" aria-live="polite">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <article className="entry" key={item.title}>
                  <div className="entry-top">
                    <span className="entry-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="entry-tag">{item.tag}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <button
                    className="entry-link"
                    type="button"
                    onClick={() => setSelected(item)}
                  >
                    Explore entry <span aria-hidden="true">↗</span>
                  </button>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <span aria-hidden="true">⌕</span>
                <h3>No discoveries found</h3>
                <p>
                  Try another search term or choose a different category.
                </p>
                <button
                  className="filter"
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Reset search
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="mission-band">
          <div>
            <div className="section-kicker">THE NEXT FRONTIER</div>
            <h2>The universe is still waiting to be explored.</h2>
            <p>
              Every discovery begins with a question. Keep looking up, stay
              curious and explore the science behind our place in the cosmos.
            </p>
          </div>
          <a className="primary" href="#explore">
            Browse the archive&nbsp; ↗
          </a>
        </section>

        <section className="about" id="about">
          <div className="about-panel">
            <div className="section-kicker">ABOUT THE PROJECT</div>
            <h2>Knowledge without boundaries.</h2>
            <p>
              Cosmos Encyclopedia is a space-exploration knowledge project
              created to make the milestones of astronomy and human spaceflight
              easier to discover. It brings together concise introductions to
              historic missions, spacecraft, observatories and scientific
              achievements in one place.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} <strong>COSMOS ENCYCLOPEDIA</strong>
        </span>
        <span>Designed &amp; developed by Ansh Maurya</span>
      </footer>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelected(null);
            }
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal-head">
              <span className="modal-icon" aria-hidden="true">
                {selected.icon}
              </span>
              <button
                className="modal-close"
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
              >
                ✕
              </button>
            </div>

            <div className="modal-category">
              {selected.category} · {selected.tag}
            </div>

            <h2 id="modal-title">{selected.title}</h2>
            <p>{selected.description}</p>

            <ul>
              {selected.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    "Cosmos Encyclopedia could not find the #root element in index.html."
  );
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
