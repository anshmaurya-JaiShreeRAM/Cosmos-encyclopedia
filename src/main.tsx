import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

type Entry = {
  title: string;
  category: string;
  description: string;
  facts: string[];
  tag: string;
};

const entries: Entry[] = [
  {
    title: "Apollo 11",
    category: "Missions",
    description: "The first crewed mission to land humans on the Moon and return them safely to Earth.",
    facts: ["Agency: NASA", "Landing: 20 July 1969", "Crew: Neil Armstrong, Buzz Aldrin, Michael Collins"],
    tag: "Lunar exploration"
  },
  {
    title: "Voyager 1",
    category: "Spacecraft",
    description: "A robotic spacecraft exploring the outer Solar System and interstellar space.",
    facts: ["Launched: 5 September 1977", "Mission: NASA", "Destination: Interstellar space"],
    tag: "Deep space"
  },
  {
    title: "James Webb Space Telescope",
    category: "Observatories",
    description: "A space observatory designed to study the early universe, distant galaxies, stars and exoplanets.",
    facts: ["Launched: 25 December 2021", "Orbit: Sun–Earth L2 region", "Partnership: NASA, ESA, CSA"],
    tag: "Astronomy"
  },
  {
    title: "Mars Perseverance",
    category: "Rovers",
    description: "A robotic rover investigating Martian geology and searching for signs of ancient microbial life.",
    facts: ["Landing: 18 February 2021", "Agency: NASA", "Companion: Ingenuity helicopter"],
    tag: "Mars exploration"
  },
  {
    title: "Sputnik 1",
    category: "Milestones",
    description: "The first artificial satellite to orbit Earth, beginning the Space Age.",
    facts: ["Launched: 4 October 1957", "Country: Soviet Union", "Orbit: Low Earth orbit"],
    tag: "First satellite"
  },
  {
    title: "International Space Station",
    category: "Spacecraft",
    description: "A permanently crewed orbital laboratory built through international cooperation.",
    facts: ["First module launched: 1998", "Orbit: Low Earth orbit", "Purpose: Research and technology"],
    tag: "Human spaceflight"
  },
  {
    title: "Hubble Space Telescope",
    category: "Observatories",
    description: "A space telescope whose observations have transformed our understanding of the universe.",
    facts: ["Launched: 24 April 1990", "Orbit: Low Earth orbit", "Mission: NASA / ESA"],
    tag: "Space telescope"
  },
  {
    title: "Chandrayaan-3",
    category: "Missions",
    description: "India's mission that achieved a successful soft landing near the Moon's south polar region.",
    facts: ["Landing: 23 August 2023", "Agency: ISRO", "Components: Vikram lander and Pragyan rover"],
    tag: "Lunar exploration"
  }
];

const categories = ["All", "Missions", "Spacecraft", "Rovers", "Observatories", "Milestones"];
const icons = ["🚀", "🛰️", "🔭", "🔴", "🌍", "🌌", "✨", "🌙"];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Entry | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    return entries.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || [
        item.title,
        item.category,
        item.description,
        item.tag,
        ...item.facts
      ].join(" ").toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;500;600;700;800&family=Orbitron:wght@500;600;700;800&display=swap');

        :root {
          color-scheme: dark;
          --bg: #050816;
          --line: rgba(143,180,255,.16);
          --muted: #9aabc9;
          --cyan: #6be7ff;
          --violet: #9b8cff;
        }

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        body {
          margin: 0;
          background: var(--bg);
          color: #edf4ff;
          font-family: 'Exo 2', sans-serif;
        }

        button, input { font: inherit; }

        .app-shell {
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 78% 5%, rgba(68,91,180,.22), transparent 34%),
            radial-gradient(ellipse at 8% 35%, rgba(0,174,210,.10), transparent 35%),
            #050816;
        }

        .topbar {
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 clamp(20px,6vw,88px);
          border-bottom: 1px solid var(--line);
          background: rgba(5,8,22,.78);
          backdrop-filter: blur(16px);
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: white;
        }

        .brand-mark {
          width: 38px;
          height: 38px;
          border: 1px solid rgba(107,231,255,.6);
          border-radius: 12px;
          display: grid;
          place-items: center;
          color: var(--cyan);
          font-size: 22px;
          box-shadow: 0 0 24px rgba(107,231,255,.14);
        }

        .brand-name {
          display: block;
          font: 700 14px Orbitron,sans-serif;
          letter-spacing: 2px;
        }

        .brand-sub {
          display: block;
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 2.6px;
          margin-top: 4px;
        }

        .nav { display: flex; gap: 30px; align-items: center; }

        .nav a {
          color: #b7c5df;
          text-decoration: none;
          font-size: 13px;
        }

        .nav a:hover { color: var(--cyan); }

        .menu {
          display: none;
          background: none;
          border: 1px solid var(--line);
          color: white;
          padding: 8px 12px;
          border-radius: 9px;
        }

        .hero {
          max-width: 1240px;
          margin: auto;
          padding: 92px 28px 72px;
          position: relative;
        }

        .eyebrow {
          color: var(--cyan);
          font: 600 10px Orbitron,sans-serif;
          letter-spacing: 3px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .eyebrow:before {
          content: '';
          width: 28px;
          height: 1px;
          background: var(--cyan);
        }

        h1 {
          font: 700 clamp(38px,6.4vw,76px)/1.08 Orbitron,sans-serif;
          letter-spacing: -2px;
          max-width: 850px;
          margin: 22px 0 18px;
        }

        .gradient {
          background: linear-gradient(100deg,#fff 12%,#85eaff 52%,#a99bff 92%);
          background-clip: text;
          color: transparent;
        }

        .hero-copy {
          color: #aab8d2;
          font-size: 17px;
          line-height: 1.7;
          max-width: 620px;
          margin: 0;
        }

        .hero-actions {
          display: flex;
          gap: 13px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .primary, .secondary {
          border-radius: 8px;
          padding: 13px 19px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .primary {
          background: linear-gradient(110deg,#6be7ff,#9c9aff);
          color: #06101f;
          border: 0;
        }

        .secondary {
          border: 1px solid var(--line);
          color: #dce8ff;
          background: rgba(255,255,255,.025);
        }

        .orbit-art {
          position: absolute;
          right: 5%;
          top: 70px;
          width: min(34vw,360px);
          aspect-ratio: 1;
          border-radius: 50%;
          border: 1px solid rgba(107,231,255,.17);
          display: grid;
          place-items: center;
          opacity: .8;
          pointer-events: none;
        }

        .orbit-art:before, .orbit-art:after {
          content: '';
          position: absolute;
          border: 1px solid rgba(155,140,255,.23);
          border-radius: 50%;
          inset: 13%;
          transform: rotate(-32deg) scaleY(.36);
        }

        .orbit-art:after {
          transform: rotate(55deg) scaleY(.36);
          border-color: rgba(107,231,255,.24);
        }

        .planet {
          width: 42%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle at 32% 28%,#a8f3ff,#4265a5 35%,#18254e 72%);
          box-shadow: 0 0 65px rgba(75,153,255,.38), inset -15px -10px 25px #080d24;
        }

        .stats {
          max-width: 1120px;
          margin: 0 auto 78px;
          padding: 0 28px;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 14px;
        }

        .stat {
          border: 1px solid var(--line);
          background: rgba(11,19,40,.66);
          padding: 20px 23px;
          border-radius: 12px;
        }

        .stat strong {
          font: 700 25px Orbitron;
          color: var(--cyan);
        }

        .stat span {
          display: block;
          color: var(--muted);
          font-size: 12px;
          margin-top: 7px;
          letter-spacing: .5px;
        }

        .section {
          max-width: 1240px;
          margin: auto;
          padding: 0 28px 90px;
        }

        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 24px;
          margin-bottom: 27px;
        }

        .section-kicker {
          color: var(--violet);
          font: 600 10px Orbitron;
          letter-spacing: 2.5px;
        }

        .section h2 {
          font: 700 clamp(25px,3.5vw,38px) Orbitron;
          margin: 10px 0 0;
        }

        .section-desc {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
          max-width: 420px;
        }

        .search-wrap {
          display: flex;
          gap: 12px;
          margin: 25px 0 17px;
          flex-wrap: wrap;
        }

        .search {
          flex: 1;
          min-width: 220px;
          background: #0a1226;
          border: 1px solid var(--line);
          border-radius: 9px;
          padding: 14px 16px;
          color: white;
          outline: none;
        }

        .search:focus {
          border-color: rgba(107,231,255,.65);
          box-shadow: 0 0 0 3px rgba(107,231,255,.08);
        }

        .filters {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .filter {
          border: 1px solid var(--line);
          background: rgba(255,255,255,.025);
          color: #aebdd8;
          border-radius: 20px;
          padding: 8px 13px;
          font-size: 11px;
          cursor: pointer;
        }

        .filter.active {
          background: rgba(107,231,255,.12);
          border-color: rgba(107,231,255,.5);
          color: var(--cyan);
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 16px;
        }

        .entry {
          border: 1px solid var(--line);
          border-radius: 13px;
          background: linear-gradient(145deg,rgba(15,28,56,.88),rgba(8,14,31,.92));
          padding: 22px;
          min-height: 220px;
          display: flex;
          flex-direction: column;
          transition: .25s;
        }

        .entry:hover {
          transform: translateY(-4px);
          border-color: rgba(107,231,255,.42);
          box-shadow: 0 15px 40px rgba(0,0,0,.2);
        }

        .entry-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .entry-icon { font-size: 25px; }

        .tag {
          display: inline-block;
          border: 1px solid rgba(107,231,255,.22);
          border-radius: 20px;
          padding: 5px 9px;
          color: var(--cyan);
          font-size: 10px;
        }

        .entry h3 {
          font: 600 16px Orbitron;
          margin: 22px 0 9px;
          line-height: 1.5;
        }

        .entry p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.65;
          margin: 0 0 20px;
        }

        .details {
          margin-top: auto;
          color: var(--cyan);
          background: none;
          border: 0;
          text-align: left;
          padding: 0;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
        }

        .empty {
          grid-column: 1/-1;
          border: 1px dashed var(--line);
          border-radius: 12px;
          padding: 42px;
          text-align: center;
          color: var(--muted);
        }

        .mission-band {
          max-width: 1184px;
          margin: 0 auto 85px;
          padding: 34px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: linear-gradient(110deg,rgba(30,57,99,.58),rgba(24,20,62,.58));
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .mission-band h2 {
          font: 700 20px Orbitron;
          margin: 0 0 9px;
        }

        .mission-band p {
          color: #aab8d2;
          font-size: 13px;
          margin: 0;
          line-height: 1.6;
        }

        .mission-symbol {
          font-size: 42px;
          color: var(--cyan);
          padding: 0 15px;
        }

        footer {
          border-top: 1px solid var(--line);
          padding: 25px 28px;
          text-align: center;
          color: #7889a8;
          font-size: 11px;
          letter-spacing: .6px;
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,.72);
          backdrop-filter: blur(7px);
          z-index: 30;
          display: grid;
          place-items: center;
          padding: 20px;
        }

        .modal {
          width: min(560px,100%);
          background: #0b142b;
          border: 1px solid rgba(107,231,255,.3);
          border-radius: 16px;
          padding: 28px;
          box-shadow: 0 25px 90px #000;
        }

        .modal-head {
          display: flex;
          justify-content: space-between;
          gap: 20px;
        }

        .modal h2 {
          font: 700 21px Orbitron;
          margin: 0 0 12px;
        }

        .close {
          background: none;
          border: 1px solid var(--line);
          color: white;
          border-radius: 8px;
          width: 34px;
          height: 34px;
          cursor: pointer;
        }

        .modal p {
          color: #aab8d2;
          line-height: 1.7;
          font-size: 14px;
        }

        .facts {
          padding-left: 18px;
          color: #c8d5eb;
          font-size: 13px;
          line-height: 2;
        }

        @media (max-width:850px) {
          .orbit-art { opacity: .22; right: -4%; top: 100px; width: 42vw; }
          .grid { grid-template-columns: repeat(2,1fr); }
          .mission-band { margin-left: 28px; margin-right: 28px; }
        }

        @media (max-width:600px) {
          .topbar { height: 66px; }

          .nav {
            display: none;
            position: absolute;
            top: 65px;
            left: 0;
            right: 0;
            background: #080f22;
            padding: 20px 25px;
            border-bottom: 1px solid var(--line);
            flex-direction: column;
            align-items: flex-start;
          }

          .nav.open { display: flex; }
          .menu { display: block; }
          .hero { padding-top: 72px; padding-bottom: 55px; }
          h1 { letter-spacing: -1.5px; }
          .orbit-art { width: 65vw; right: -20%; top: 120px; opacity: .13; }
          .stats { grid-template-columns: 1fr; margin-bottom: 65px; }
          .stat { padding: 15px 18px; }
          .section-head { display: block; }
          .section-desc { margin-top: 14px; }
          .grid { grid-template-columns: 1fr; }
          .entry { min-height: 190px; }
          .mission-band { margin-left: 20px; margin-right: 20px; padding: 23px; }
          .mission-symbol { display: none; }
        }
      `}</style>

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Cosmos Encyclopedia home">
          <span className="brand-mark">✦</span>
          <span>
            <span className="brand-name">COSMOS</span>
            <span className="brand-sub">ENCYCLOPEDIA</span>
          </span>
        </a>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#explore" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="#missions" onClick={() => setMenuOpen(false)}>Missions</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

        <button
          className="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="orbit-art">
            <div className="planet" />
          </div>

          <div className="eyebrow">A journey beyond Earth</div>

          <h1>
            Explore the <span className="gradient">infinite</span> universe.
          </h1>

          <p className="hero-copy">
            Discover the missions, machines and breakthroughs that shaped humanity's
            journey into space. A gateway to the story of exploration beyond our world.
          </p>

          <div className="hero-actions">
            <a className="primary" href="#explore">Explore the archive&nbsp; ↗</a>
            <a className="secondary" href="#about">About this project</a>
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
              Search the archive or choose a subject to begin. Select any entry to read its key facts.
            </p>
          </div>

          <div className="search-wrap">
            <input
              className="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="⌕  Search missions, spacecraft, discoveries..."
              aria-label="Search encyclopedia"
            />
          </div>

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid">
            {filtered.map((item) => (
              <article className="entry" key={item.title}>
                <div className="entry-top">
                  <span className="entry-icon">{icons
