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

const categories = [
  "All",
  "Missions",
  "Spacecraft",
  "Rovers",
  "Observatories",
  "Milestones"
];

const icons = ["🚀", "🛰️", "🔭", "🔴", "🌍", "🌌", "✨", "🌙"];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Entry | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    return entries.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const q = query.trim().toLowerCase();

      const matchesQuery =
        !q ||
        [
          item.title,
          item.category,
          item.description,
          item.tag,
          ...item.facts
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;500;600;700;800&family=Orbitron:wght@500;600;700;800&display=swap');

        :root {
          --bg: #050a18;
          --panel: #0b142b;
          --cyan: #6be7ff;
          --blue: #718cff;
          --text: #edf5ff;
          --muted: #9aabc8;
          --line: rgba(145, 184, 255, .15);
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
          font-family: 'Exo 2', sans-serif;
        }

        button, input { font: inherit; }

        button, a {
          -webkit-tap-highlight-color: transparent;
        }

        a { color: inherit; text-decoration: none; }

        .app-shell {
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 80% 10%, rgba(52, 80, 170, .12), transparent 35%),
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
          background: rgba(5, 10, 24, .88);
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
          padding: 110px 9% 95px;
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
          font: 800 clamp(38px, 6.2vw, 76px) Orbitron, sans-serif;
          letter-spacing: -3px;
          line-height: 1.15;
          margin: 22px 0;
        }

        .gradient {
          background: linear-gradient(100deg, #6be7ff, #8294ff, #d3a8ff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero-copy {
          color: var(--muted);
          max-width: 570px;
          font-size: 16px;
          line-height: 1.8;
        }

        .hero-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 28px;
        }

        .primary, .secondary {
          padding: 14px 21px;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 700;
          transition: transform .2s, box-shadow .2s;
        }

        .primary {
          color: #06101d;
          background: linear-gradient(110deg, var(--cyan), #a4caff);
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
          width: 360px;
          height: 360px;
          border: 1px solid rgba(107,231,255,.2);
          border-radius: 50%;
          display: grid;
          place-items: center;
          pointer-events: none;
        }

        .orbit-art::before, .orbit-art::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(107,231,255,.12);
          border-radius: 50%;
        }

        .orbit-art::before { inset: 35px; }
        .orbit-art::after { inset: 75px; }

        .planet {
          width: 145px;
          height: 145px;
          border-radius: 50%;
          background:
            radial-gradient(circle at 30% 25%, #b4eaff, #4974b9 30%, #142a54 70%, #080e20);
          box-shadow:
            0 0 45px rgba(86,175,255,.35),
            inset -20px -10px 30px #030817;
        }

        .stats {
          margin: 0 9% 85px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid var(--line);
          border-radius: 12px;
          background: rgba(12, 23, 46, .55);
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

        .section {
          padding: 20px 9% 75px;
        }

        .section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 32px;
        }

        .section h2, .mission-band h2 {
          font: 700 clamp(23px, 3vw, 32px) Orbitron, sans-serif;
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
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
        }

        .entry {
          min-height: 220px;
          padding: 23px;
          border: 1px solid var(--line);
          border-radius: 11px;
          background: linear-gradient(145deg, rgba(16,29,57,.85), rgba(8,16,34,.9));
          transition: transform .25s, border-color .25s, box-shadow .25s;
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
          min-height: 61px;
        }

        .entry-link {
          background: transparent;
          border: 0;
          color: var(--cyan);
          cursor: pointer;
          padding: 8px 0 0;
          font-size: 12px;
          font-weight: 700;
        }

        .entry-link span { margin-left: 5px; }

        .empty-state {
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
            radial-gradient(ellipse at 90% 50%, rgba(67,119,210,.2), transparent 45%),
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

        .mission-symbol {
          font-size: 42px;
          color: var(--cyan);
          padding: 0 15px;
        }

        .about-section { padding-bottom: 85px; }

        .about-copy {
          max-width: 760px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }

        footer {
          border-top: 1px solid var(--line);
          padding: 25px 28px;
          text-align: center;
          color: #7889a8;
          font-size: 11px;
          letter-spacing: .6px;
        }

        footer span { color: var(--cyan); padding: 0 7px; }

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
          max-height: 85vh;
          overflow-y: auto;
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
          font: 700 21px Orbitron, sans-serif;
          margin: 12px 0;
        }

        .close {
          flex-shrink: 0;
          background: none;
          border: 1px solid var(--line);
          color: white;
          border-radius: 8px;
          width: 34px;
          height: 34px;
          cursor: pointer;
          font-size: 20px;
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

        @media (max-width: 1000px) {
          .orbit-art { opacity: .2; right: -4%; width: 310px; height: 310px; }
          .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 600px) {
          .topbar { height: 66px; padding: 0 6%; }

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
          .hero { padding: 72px 7% 55px; min-height: 470px; }
          h1 { letter-spacing: -1.5px; }
          .orbit-art { width: 65vw; height: 65vw; right: -20%; top: 120px; opacity: .13; }
          .stats { grid-template-columns: 1fr; margin: 0 7% 65px; }
          .stat { padding: 15px 18px; border-right: 0; border-bottom: 1px solid var(--line); }
          .stat:last-child { border-bottom: 0; }
          .section { padding-left: 7%; padding-right: 7%; }
          .section-head { display: block; }
          .section-desc { margin-top: 14px; }
          .grid { grid-template-columns: 1fr; }
          .entry { min-height: 190px; }
          .mission-band { margin: 0 7% 65px; padding: 23px; }
          .mission-symbol { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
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
          aria-expanded={menuOpen}
        >
          ☰
        </button>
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

          <div className="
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
