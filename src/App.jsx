import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronRight, Command, Github, Home, Layers3, ListTodo, Menu,
  MessageSquareText, Plus, Sparkles, StickyNote, Target, X, Zap
} from "lucide-react";

const navigation = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "notes", label: "Notes", icon: StickyNote },
  { id: "reminders", label: "Reminders", icon: Bell },
  { id: "tasks", label: "Tasks", icon: ListTodo },
  { id: "apml", label: "APML intelligence", icon: Activity }
];

const initialNotes = [
  { id: 1, text: "NOVA is my personal space for ideas, plans and things worth remembering.", date: "Pinned note" }
];

function EmptyState({ icon: Icon, title, detail }) {
  return <div className="empty-state"><span className="empty-icon"><Icon size={21} /></span><strong>{title}</strong><p>{detail}</p></div>;
}

export default function App() {
  const [active, setActive] = useState("overview");
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState(() => {
    try { const saved = localStorage.getItem("nova.notes.v1"); return saved ? JSON.parse(saved) : initialNotes; }
    catch { return initialNotes; }
  });
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const dateLabel = useMemo(() => new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long" }).format(new Date()), []);
  function saveNote(event) {
    event.preventDefault();
    const value = noteText.trim();
    if (!value) return;
    const next = [{ id: Date.now(), text: value, date: "Just now" }, ...notes];
    setNotes(next); localStorage.setItem("nova.notes.v1", JSON.stringify(next));
    setNoteText(""); setToast("Saved to your notes"); window.setTimeout(() => setToast(""), 2200);
  }
  function removeNote(id) {
    const next = notes.filter((note) => note.id !== id);
    setNotes(next); localStorage.setItem("nova.notes.v1", JSON.stringify(next));
  }
  function selectSection(id) { setActive(id); setMobileNav(false); }
  const sectionTitle = navigation.find((item) => item.id === active)?.label ?? "Overview";

  return (
    <div className="nova-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <a className="brand" href="#overview" onClick={() => selectSection("overview")}>
          <span className="brand-symbol"><Sparkles size={19} /></span>
          <span><b>PRASAD<span className="brand-dot">.</span></b><small>PERSONAL AI SPACE</small></span>
        </a>
        <div className="side-label">YOUR WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${active === id ? "active" : ""}`} onClick={() => selectSection(id)}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {id === "apml" && <span className="nav-new">LINKED</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="private-card"><span className="private-icon"><Target size={16} /></span><b>Built around your day</b><p>A focused space for thinking, organising and making progress.</p></div>
          <div className="sidebar-foot"><span className="online-dot" /> Personal workspace</div>
        </div>
      </aside>
      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle menu">{mobileNav ? <X size={19} /> : <Menu size={19} />}</button>
            <div className="breadcrumb"><span>Prasad Kundar</span><ChevronRight size={13} /><b>{sectionTitle}</b></div>
          </div>
          <div className="topbar-right"><span className="today-label"><CalendarDays size={14} />{dateLabel}</span><span className="avatar">PK</span></div>
        </header>

        <div className="page-content">
          {active === "overview" && (
            <>
              <section className="personal-hero">
                <div className="hero-copy">
                  <div className="eyebrow hero-eyebrow"><span className="eyebrow-pulse" /> PERSONAL AI · IDEAS INTO ACTION</div>
                  <h1>Your ideas.<br /><span>Your world.</span><br />One intelligent space.</h1>
                  <p className="lead hero-lead">I'm Prasad Kundar. This is my evolving AI workspace for building, exploring and bringing everyday work together.</p>
                  <div className="hero-actions">
                    <button className="primary-button hero-primary" onClick={() => document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" })}>Explore my workspace <ArrowDownRight size={16} /></button>
                    <a className="secondary-button" href="https://github.com/kundarwork-debug/personal-ai" target="_blank" rel="noreferrer"><Github size={16} /> View on GitHub <ArrowUpRight size={14} /></a>
                  </div>
                  <div className="hero-meta"><span><i className="meta-dot" /> INDEPENDENTLY BUILT</span><span>REACT · VITE · CLOUDFLARE</span></div>
                </div>
                <div className="hero-visual" aria-label="Abstract glowing AI orbital artwork">
                  <div className="visual-grid" /><div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" /><div className="visual-orbit orbit-c" />
                  <div className="visual-core"><Sparkles size={34} /><span>PK</span></div>
                  <div className="float-chip chip-top"><Zap size={13} /> THINK · BUILD · IMPROVE</div>
                  <div className="float-chip chip-bottom"><span className="chip-live" /> PERSONAL WORKSPACE</div>
                </div>
              </section>

              <section className="intro-strip"><span className="intro-mark">✳</span><p>A personal corner of the internet where <b>curiosity meets practical tools.</b> Explore what I'm building, or jump into the workspace.</p><a href="https://github.com/kundarwork-debug/personal-ai" target="_blank" rel="noreferrer">Explore the code <ArrowUpRight size={14} /></a></section>

              <section className="feature-section">
                <div className="section-heading"><div><span className="eyebrow">THE SPACE</span><h2>More than a dashboard.</h2></div><span className="section-note">A growing collection of useful things</span></div>
                <div className="feature-grid">
                  <article className="feature-card feature-main"><div className="feature-icon violet"><Sparkles size={19} /></div><span className="feature-kicker">01 / PERSONAL WORKSPACE</span><h3>Think clearly.<br />Keep everything moving.</h3><p>Capture thoughts, organise the day and keep useful information close at hand.</p><button className="feature-link" onClick={() => document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" })}>Open workspace <ArrowUpRight size={14} /></button><div className="feature-decoration"><div /><div /><div /></div></article>
                  <article className="feature-card"><div className="feature-icon blue"><Activity size={19} /></div><span className="feature-kicker">02 / CONNECTED PROJECT</span><h3>APML intelligence</h3><p>A dedicated space for future insights and a secure connection to APML.</p><span className="status-pill">In setup</span></article>
                  <article className="feature-card"><div className="feature-icon amber"><Layers3 size={19} /></div><span className="feature-kicker">03 / EXPERIMENTS</span><h3>Ideas in progress</h3><p>A home for AI experiments, useful workflows and projects as they take shape.</p><span className="status-pill">Evolving</span></article>
                </div>
              </section>

              <section className="workspace-section" id="workspace">
                <div className="section-heading"><div><span className="eyebrow">YOUR PERSONAL SPACE</span><h2>A place to pick up where you left off.</h2></div><span className="section-note">Saved locally in this browser</span></div>
                <div className="quick-stats">
                  <div className="stat-card"><span className="stat-icon violet"><StickyNote size={17} /></span><div><small>Notes saved</small><strong>{notes.length}</strong></div><span className="stat-caption">Your thoughts</span></div>
                  <div className="stat-card"><span className="stat-icon blue"><Bell size={17} /></span><div><small>Reminders</small><strong>—</strong></div><span className="stat-caption">Coming soon</span></div>
                  <div className="stat-card"><span className="stat-icon amber"><ListTodo size={17} /></span><div><small>Tasks</small><strong>—</strong></div><span className="stat-caption">Coming soon</span></div>
                </div>
                <div className="section-heading"><div><span className="eyebrow">CAPTURE A THOUGHT</span><h2>What's on your mind?</h2></div><span className="section-note">Private to this browser for now</span></div>
                <section className="capture-card"><form onSubmit={saveNote}><textarea value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="A thought, an idea, something to remember…" aria-label="Write a note" /><div className="capture-bottom"><span><Command size={13} /> A small thought today can save time tomorrow.</span><button className="primary-button" type="submit" disabled={!noteText.trim()}><Plus size={15} /> Save note</button></div></form></section>
                <div className="section-heading notes-heading"><div><span className="eyebrow">YOUR MEMORY SPACE</span><h2>Recent notes</h2></div><button className="text-button" onClick={() => selectSection("notes")}>View all <ArrowUpRight size={14} /></button></div>
                <section className="notes-card">{notes.length ? <div className="note-list">{notes.slice(0, 3).map((note) => <article className="note-row" key={note.id}><span className="note-bullet"><StickyNote size={15} /></span><div className="note-copy"><p>{note.text}</p><small>{note.date}</small></div><button className="remove-note" onClick={() => removeNote(note.id)} aria-label="Delete note"><X size={15} /></button></article>)}</div> : <EmptyState icon={MessageSquareText} title="Nothing saved yet" detail="Your notes will appear here when you capture your first thought." />}</section>
              </section>
            </>
          )}

          {active === "notes" && <SectionPage eyebrow="YOUR MEMORY SPACE" title="Notes" description="Keep useful thoughts, links and little details in one place."><section className="capture-card"><form onSubmit={saveNote}><textarea value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="Write something worth remembering…" aria-label="Write a note" /><div className="capture-bottom"><span>Saved in this browser</span><button className="primary-button" type="submit" disabled={!noteText.trim()}><Plus size={15} /> Save note</button></div></form></section><section className="notes-card notes-page">{notes.length ? <div className="note-list">{notes.map((note) => <article className="note-row" key={note.id}><span className="note-bullet"><StickyNote size={15} /></span><div className="note-copy"><p>{note.text}</p><small>{note.date}</small></div><button className="remove-note" onClick={() => removeNote(note.id)} aria-label="Delete note"><X size={15} /></button></article>)}</div> : <EmptyState icon={StickyNote} title="Your notes start here" detail="Save a thought above and it will stay in this browser." />}</section></SectionPage>}
          {active === "reminders" && <SectionPage eyebrow="DON'T LET IT SLIP" title="Reminders" description="A gentle nudge at the right moment."><EmptyState icon={Bell} title="Reminders are next" detail="We'll add dates, times and notification delivery in a dedicated step." /></SectionPage>}
          {active === "tasks" && <SectionPage eyebrow="MAKE ROOM FOR PROGRESS" title="Tasks" description="Turn intentions into small, manageable steps."><EmptyState icon={ListTodo} title="Your task list is waiting" detail="Task creation, priorities and completion tracking will come next." /></SectionPage>}
          {active === "apml" && <SectionPage eyebrow="CONNECTED PROJECT" title="APML intelligence" description="A private view of how your APML Portal is being used."><div className="apml-placeholder"><span className="apml-symbol"><Activity size={20} /></span><div><b>APML connection will be added securely</b><p>Analytics will load through a protected server connection after NOVA's Google sign-in is configured. No APML password or secret will be stored in this React app.</p></div><span className="coming-tag">IN SETUP</span></div><div className="apml-preview-grid"><div><small>VISITORS</small><strong>—</strong><span>Awaiting secure connection</span></div><div><small>PDF DOWNLOADS</small><strong>—</strong><span>Awaiting secure connection</span></div><div><small>MEDIA DOWNLOADS</small><strong>—</strong><span>Awaiting secure connection</span></div></div></SectionPage>}
        </div>
        <footer className="app-footer"><span><span className="footer-spark">✳</span> PRASAD KUNDAR <i>·</i> Personal AI</span><span>Curiosity, organised.</span></footer>
      </main>
      {toast && <div className="toast"><Check size={15} />{toast}</div>}
    </div>
  );
}

function SectionPage({ eyebrow, title, description, children }) {
  return <section className="section-page"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="lead">{description}</p><div className="section-content">{children}</div></section>;
}
