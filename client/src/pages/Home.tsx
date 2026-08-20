/**
 * CUT-PAPER VOLTAGE: original monochrome route deck; each route owns one photo,
 * one geometric backing plane, one particle field, and independent pop-out motion.
 */
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Instagram, Linkedin, MoveUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

type MenuItem = { id: string; label: string; description: string; index: string };

const entryAssets = [
  asset("abdul-entry-desktop.png"),
  asset("abdul-entry-mobile.png"),
  asset("abdul-split-a-mark.png"),
  asset("abdul-hero-cutpaper.jpg"),
  asset("route-01-signal-monochrome.png"),
  asset("route-02-profile-monochrome.png"),
  asset("route-03-work-monochrome.png"),
  asset("route-04-system-monochrome.png"),
  asset("route-05-github-monochrome.png"),
];

const menuItems: MenuItem[] = [
  { id: "signal", label: "Home", description: "Start here", index: "01" },
  { id: "profile", label: "About", description: "Who I am", index: "02" },
  { id: "work", label: "Projects", description: "Selected work", index: "03" },
  { id: "system", label: "Skills", description: "Tools I use", index: "04" },
  { id: "contact", label: "Contact", description: "Get in touch", index: "05" },
];

const projects = [
  { name: "AEGIS", code: "GLITCHCON_02", type: "NODE / SOCKET.IO", status: "LIVE / REAL-TIME", evidence: "MODERATION / SOCKET CHANNEL", summary: "AI-powered real-time chat moderation for learning communities with configurable boundaries and private educational feedback.", repo: "https://github.com/AbdulArshath007/Ai-Moderator", live: "https://ai-moderator-kappa.vercel.app" },
  { name: "CRYSO", code: "DEVTHON_01", type: "FULL STACK / JS", status: "LIVE / DASHBOARD", evidence: "TREND SIGNAL / DATA VIEW", summary: "Crypto intelligence and trend-prediction dashboard built for the Devthon 1.0 Crypto & Trend Intelligence track.", repo: "https://github.com/AbdulArshath007/Cryso-MemeCoinRadar", live: "https://cryso-frontend.onrender.com" },
  { name: "ZAARS", code: "REASONING_03", type: "REACT / VITE / GROQ", status: "LIVE / REASONING", evidence: "MULTI-FILE / AI CONTEXT", summary: "Multi-file mathematical reasoning for documents, text, and images, designed around structured output and retained context.", repo: "https://github.com/AbdulArshath007/ZAARS-Zero-Error-AI-Agent-Reasoning-System-", live: "https://zaars-ai.vercel.app" },
  { name: "FITTI", code: "STUDIO_04", type: "TYPESCRIPT / FIREBASE", status: "LIVE / STUDIO", evidence: "FIRESTORE / PRODUCT STATE", summary: "TypeScript AI Studio application with Gemini integration, Firebase and Firestore configuration, and a Vercel deployment.", repo: "https://github.com/AbdulArshath007/Fitti", live: "https://fitti-alpha.vercel.app" },
];

const skillGroups = [
  { label: "BUILD", values: ["React + Vite", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { label: "REASON", values: ["Groq + Llama", "Gemini API", "AI moderation", "Multi-file context"] },
  { label: "SHIP", values: ["Vercel", "Render", "Socket.IO", "PostgreSQL"] },
];

const particles = [
  [8, 13, 7], [24, 7, 5], [47, 11, 8], [71, 6, 4], [89, 18, 7], [13, 38, 5], [79, 42, 6], [33, 63, 4], [64, 73, 8], [91, 79, 5], [19, 88, 6], [49, 94, 4],
] as const;

type RouteVisualProps = { image: string; alt: string; variant: number };

function RouteVisual({ image, alt, variant }: RouteVisualProps) {
  const direction = variant % 2 === 0 ? -1 : 1;
  return (
    <div className={`route-visual visual-${variant}`}>
      <motion.div
        className="route-plane"
        initial={{ opacity: 0, x: -48 * direction, y: 32, rotate: -8 * direction, scale: 0.94 }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: -3 * direction, scale: 1 }}
        viewport={{ amount: 0.42, once: false }}
        transition={{ duration: 0.46, ease: [0.23, 1, 0.32, 1] }}
      />
      <motion.div
        className="route-particles"
        initial={{ opacity: 0, x: 22 * direction, y: -24, rotate: 5 * direction }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        viewport={{ amount: 0.42, once: false }}
        transition={{ duration: 0.38, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
        aria-hidden="true"
      >
        {particles.map(([left, top, size], index) => <i key={index} style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${-index * 0.18}s` }} />)}
      </motion.div>
      <motion.img
        src={image}
        alt={alt}
        initial={{ opacity: 0, x: 64 * direction, y: 18, rotate: 6 * direction, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: variant % 2 === 0 ? 2.4 : -2.4, scale: 1 }}
        viewport={{ amount: 0.42, once: false }}
        transition={{ duration: 0.54, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
      />
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState("signal");
  const [wipeKey, setWipeKey] = useState(0);
  const [entryStage, setEntryStage] = useState<"loading" | "entry" | "portfolio">("loading");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const deckButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const orderedSections = useMemo(() => menuItems.map((item) => item.id), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -42% 0px", threshold: [0.15, 0.38, 0.62] },
    );
    orderedSections.forEach((id) => { const section = sectionRefs.current[id]; if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, [orderedSections]);

  useEffect(() => {
    let cancelled = false;
    const preload = (src: string) => new Promise<void>((resolve) => {
      const image = new Image();
      image.onload = () => resolve();
      image.onerror = () => resolve();
      image.src = src;
    });
    const minimumLoadTime = new Promise<void>((resolve) => window.setTimeout(resolve, 820));
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const windowLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    Promise.all([...entryAssets.map(preload), minimumLoadTime, fontsReady, windowLoaded])
      .then(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
      .then(() => { if (!cancelled) setEntryStage("entry"); });
    return () => { cancelled = true; };
  }, []);

  const moveTo = (id: string) => {
    setActive(id);
    setWipeKey((value) => value + 1);
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDeckKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      moveTo(menuItems[index].id);
      return;
    }
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (direction) {
      event.preventDefault();
      const nextIndex = (index + direction + menuItems.length) % menuItems.length;
      deckButtonRefs.current[nextIndex]?.focus();
    }
  };

  const enterPortfolio = () => {
    window.scrollTo(0, 0);
    setEntryStage("portfolio");
  };

  const returnToMainMenu = () => {
    setActive("signal");
    setWipeKey(0);
    window.scrollTo(0, 0);
    setEntryStage("entry");
  };

  return (
    <div className="portfolio-shell">
    <main className={`portfolio portfolio-ready ${entryStage === "portfolio" ? "portfolio-visible" : "portfolio-preloading"}`} aria-hidden={entryStage !== "portfolio"}>
      <div className="grain" aria-hidden="true" />
      <div className="side-signal" aria-hidden="true"><span>AA / INTERFACE &amp; SYSTEMS</span></div>
      <AnimatePresence>{wipeKey > 0 && <motion.div key={wipeKey} className="signal-wipe" initial={{ x: "-125%", skewX: -15 }} animate={{ x: "130%", skewX: -15 }} exit={{ opacity: 0 }} transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }} />}</AnimatePresence>

      <header className="site-header">
        <a className="brand" href="#signal" onClick={(event) => { event.preventDefault(); moveTo("signal"); }} aria-label="Go to Signal route">
          <img src={asset("abdul-split-a-mark.png")} alt="" className="brand-mark" />
          <span className="brand-copy"><strong>ABDUL</strong><em>ARSHATH</em></span>
        </a>
        <p className="header-state">ROUTE / {menuItems.find((item) => item.id === active)?.index}</p>
      </header>

      <nav className="command-deck" aria-label="Portfolio routes">
        <p className="deck-label"><span>AA</span> / NAVIGATION CORE</p>
        <div className="deck-list">
          {menuItems.map((item, index) => (
            <button key={item.id} ref={(element) => { deckButtonRefs.current[index] = element; }} type="button" className={active === item.id ? "deck-item active" : "deck-item"} onClick={() => moveTo(item.id)} onKeyDown={(event) => handleDeckKeyDown(event, index)} aria-current={active === item.id ? "page" : undefined}>
              <b>{item.index}</b><span><strong>{item.label}</strong><small>{item.description}</small></span><i aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="deck-status"><span>ACTIVE FILE</span> / {active.toUpperCase()}<small>SPACE / ENTER: SELECT</small></p>
      </nav>

      <section id="signal" ref={(element) => { sectionRefs.current.signal = element; }} className="route route-signal">
        <div className="route-copy hero-copy">
          <p className="eyebrow">HOME / 01</p>
          <h1>MAKE THE<br /><i>INTERFACE</i><br />ANSWER BACK.</h1>
          <p className="route-lead">Public work spans AI moderation, crypto intelligence, multi-file reasoning, and TypeScript product prototypes.</p>
          <button type="button" className="signal-button" onClick={() => moveTo("profile")}>ENTER PROFILE <ArrowDownRight size={19} strokeWidth={3} /></button>
          <p className="brand-lockup"><img src={asset("abdul-split-a-mark.png")} alt="" /> <span><b>ABDUL ARSHATH</b> / BUILDER OF AI SYSTEMS + SHARP DIGITAL EXPERIENCES</span></p>
        </div>
        <RouteVisual image={asset("route-01-signal-monochrome.png")} alt="A monochrome portrait with friends" variant={1} />
        <span className="route-index" aria-hidden="true">01</span>
        <span className="route-state" aria-hidden="true"><b>ROUTE</b><i>01</i><em>SELECTED</em></span>
        <span className="route-stamp" aria-hidden="true"><img src={asset("abdul-split-a-mark.png")} alt="" /><b>AA</b></span>
      </section>

      <section id="profile" ref={(element) => { sectionRefs.current.profile = element; }} className="route route-profile">
        <div className="route-copy">
          <p className="eyebrow">ABOUT / 02</p>
          <h2>BUILD WITH<br /><i>INTENT.</i></h2>
          <p className="route-lead">A builder’s practice across AI systems, web products, and experimental routes. The intent is direct: give capability a clear interface.</p>
          <div className="fact-row"><span>AI SYSTEMS</span><span>WEB PRODUCTS</span><span>OPEN SOURCE</span></div>
        </div>
        <RouteVisual image={asset("route-02-profile-monochrome.png")} alt="Monochrome side-profile portrait of Abdul Arshath" variant={2} />
        <span className="route-index" aria-hidden="true">02</span>
        <span className="route-state" aria-hidden="true"><b>ROUTE</b><i>02</i><em>PROFILE</em></span>
        <span className="route-stamp" aria-hidden="true"><img src={asset("abdul-split-a-mark.png")} alt="" /><b>AA</b></span>
      </section>

      <section id="work" ref={(element) => { sectionRefs.current.work = element; }} className="route route-work">
        <div className="route-copy work-copy">
          <p className="eyebrow">PROJECTS / 03</p>
          <h2>WORK<br /><i>IN MOTION.</i></h2>
          <div className="project-list">
            {projects.map((project, index) => <article key={project.name} className="build-file">
              <p><span>{project.code}</span> / {project.type}</p>
              <div className={`file-art art-${index + 1}`} aria-hidden="true"><i /><i /><i /><i /></div>
              <p className="file-evidence">{project.evidence}</p>
              <h3>{project.name}</h3>
              <div className="file-status"><i />{project.status}</div>
              <p className="file-summary">{project.summary}</p>
              <div className="file-actions"><a href={project.repo} target="_blank" rel="noreferrer">SOURCE <Github size={13} /></a><a href={project.live} target="_blank" rel="noreferrer">LIVE <ArrowUpRight size={13} /></a></div>
            </article>)}
          </div>
        </div>
        <RouteVisual image={asset("route-03-work-monochrome.png")} alt="Monochrome mirror portrait of Abdul Arshath" variant={3} />
        <span className="route-index" aria-hidden="true">03</span>
        <span className="route-state" aria-hidden="true"><b>ROUTE</b><i>03</i><em>BUILD FILES</em></span>
        <span className="route-stamp" aria-hidden="true"><img src={asset("abdul-split-a-mark.png")} alt="" /><b>AA</b></span>
      </section>

      <section id="system" ref={(element) => { sectionRefs.current.system = element; }} className="route route-system">
        <div className="route-copy system-copy">
          <p className="eyebrow">SKILLS / 04</p>
          <h2>THE <i>SYSTEM</i><br />BEHIND THE SCREEN.</h2>
          <p className="route-lead">The public work turns AI capability into concrete systems: moderation, intelligence dashboards, and structured reasoning tools.</p>
          <div className="skill-stack">{skillGroups.map((group, index) => <article key={group.label} className="skill-group"><span>0{index + 1}</span><h3>{group.label}</h3><ul>{group.values.map((value) => <li key={value}>{value}</li>)}</ul></article>)}</div>
        </div>
        <RouteVisual image={asset("route-04-system-monochrome.png")} alt="Monochrome close portrait of Abdul Arshath" variant={4} />
        <span className="route-index" aria-hidden="true">04</span>
        <span className="route-state" aria-hidden="true"><b>ROUTE</b><i>04</i><em>CALIBRATED</em></span>
        <span className="route-stamp" aria-hidden="true"><img src={asset("abdul-split-a-mark.png")} alt="" /><b>AA</b></span>
      </section>

      <section id="contact" ref={(element) => { sectionRefs.current.contact = element; }} className="route route-github">
        <div className="route-copy contact-copy">
          <p className="eyebrow">CONTACT / 05</p>
          <h2>LET&apos;S<br /><i>CONNECT.</i></h2>
          <p className="route-lead">Find the work, follow the process, or start a conversation through the channels below.</p>
          <div className="contact-links">
            <a href="https://www.instagram.com/arxhath_over_heaven?igsh=MXZsaDgybTJ2YW9qeg%3D%3D" target="_blank" rel="noreferrer"><Instagram size={18} strokeWidth={2.4} /><span><b>INSTAGRAM</b><small>@arxhath_over_heaven</small></span><ArrowUpRight size={16} strokeWidth={2.6} /></a>
            <a href="https://github.com/AbdulArshath007" target="_blank" rel="noreferrer"><Github size={18} strokeWidth={2.4} /><span><b>GITHUB</b><small>@AbdulArshath007</small></span><ArrowUpRight size={16} strokeWidth={2.6} /></a>
            <a href="https://www.linkedin.com/in/abdul-arshath-908281216?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer"><Linkedin size={18} strokeWidth={2.4} /><span><b>LINKEDIN</b><small>Abdul Arshath</small></span><ArrowUpRight size={16} strokeWidth={2.6} /></a>
            <a href="https://x.com/AbdulArshath4" target="_blank" rel="noreferrer"><strong className="contact-x">X</strong><span><b>X / TWITTER</b><small>@AbdulArshath4</small></span><ArrowUpRight size={16} strokeWidth={2.6} /></a>
          </div>
        </div>
        <RouteVisual image={asset("route-05-github-monochrome.png")} alt="Monochrome group portrait with Abdul Arshath" variant={5} />
        <span className="route-index" aria-hidden="true">05</span>
        <span className="route-state" aria-hidden="true"><b>ROUTE</b><i>05</i><em>CONTACT</em></span>
        <span className="route-stamp" aria-hidden="true"><img src={asset("abdul-split-a-mark.png")} alt="" /><b>AA</b></span>
      </section>
      <footer className="footer-return">
        <button type="button" className="footer-main-menu" onClick={returnToMainMenu}><span>RETURN TO<br />MAIN MENU ↖</span></button>
        <button type="button" className="footer-top" onClick={() => moveTo("signal")}><span>RETURN<br />TO TOP ↑</span></button>
      </footer>
    </main>
    {entryStage === "loading" && <div className="entry-overlay"><div className="entry-loading" aria-label="Preparing portfolio"><div className="skeleton-rail" aria-hidden="true" /><header className="skeleton-header" aria-hidden="true"><i /><span /><b /></header><nav className="skeleton-nav" aria-hidden="true"><i /><i /><i /><i /><i /></nav><section className="skeleton-hero" aria-hidden="true"><div className="skeleton-copy"><i /><b /><b /><b /><span /><span /><em /></div><div className="skeleton-portrait" /></section><footer className="skeleton-footer" aria-hidden="true"><i /><i /></footer></div></div>}
    {entryStage === "entry" && <div className="entry-overlay"><main className="entry-screen entry-screen-art-only"><picture><source media="(max-width: 800px)" srcSet={asset("abdul-entry-mobile.png")} /><img className="entry-scene" src={asset("abdul-entry-desktop.png")} alt="Original hero artwork created by Abdul Arshath" /></picture><button className="entry-art-action" type="button" onClick={enterPortfolio} aria-label="Enter portfolio" /></main></div>}
    </div>
  );
}
