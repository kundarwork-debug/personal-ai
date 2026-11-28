import { useMemo, useRef, useState } from "react";
import {
  Activity, ArrowUpRight, Bell, CalendarDays, Check, ChevronRight,
  Home, ListTodo, Menu, MessageSquareText, Plus, Search, Settings,
  Sparkles, StickyNote, Target, Trash2, X, Brain, Command
} from "lucide-react";

const STORAGE_KEY = "nova.notes.v1";

const navigation = [
  { id: "home", label: "Home", icon: Home },
  { id: "ask", label: "Ask NOVA", icon: MessageSquareText },
  { id: "notes", label: "Notes", icon: StickyNote },
  { id: "reminders", label: "Reminders", icon: Bell },
  { id: "tasks", label: "Tasks", icon: ListTodo },
  { id: "memory", label: "Memory", icon: Brain },
  { id: "apml", label: "APML intelligence", icon: Activity }
];

const initialNotes = [
  { id: 1, text: "NOVA is my private space for ideas, plans and things worth remembering.", date: "Pinned note" }
];

function readNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialNotes;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialNotes;
  } catch {
    return initialNotes;
  }
}

function EmptyState({ icon: Icon, title, detail }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon size={19} strokeWidth={1.7} /></span>
      <strong>{title}</strong>
      <p>{detail}</p>
    </div>
  );
}

function SectionIntro({ eyebrow, title, description, action }) {
  return (
    <div className="section-intro">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </div>
      {action}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("home");
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState(readNotes);
  const [searchText, setSearchText] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const noteInput = useRef(null);

  const now = new Date();
  const dateLabel = useMemo(
    () => new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now),
    []
  );
  const greeting = now.getHours() < 12 ? "Good morning." : now.getHours() < 17 ? "Good afternoon." : "Good evening.";
  const sectionTitle = navigation.find((item) => item.id === active)?.label ?? "Home";
  const filteredNotes = notes.filter((note) => (note.text || "").toLowerCase().includes(searchText.toLowerCase()));

  function persistNotes(next) {
    setNotes(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setToast("Could not save — browser storage may be full");
      window.setTimeout(() => setToast(""), 2600);
    }
  }

  function saveNote(event) {
    event.preventDefault();
    const value = noteText.trim();
    if (!value) return;
    const next = [{ id: Date.now(), text: value, date: "Just now" }, ...notes];
    persistNotes(next);
    setNoteText("");
    setToast("Saved to your notes");
    window.setTimeout(() => setToast(""), 2200);
  }

  function removeNote(id) {
    persistNotes(notes.filter((note) => note.id !== id));
    setToast("Note deleted");
    window.setTimeout(() => setToast(""), 1800);
  }

  function selectSection(id) {
    setActive(id);
    setMobileNav(false);
  }

  function startNote() {
    selectSection("notes");
    window.setTimeout(() => noteInput.current?.focus(), 60);
  }

  return (
    <div className="nova-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); selectSection("home"); }}>
          <span className="brand-symbol"><Sparkles size={18} /></span>
          <span className="brand-wordmark"><b>NOVA</b><small>YOUR PERSONAL SPACE</small></span>
        </a>

        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${active === id ? "active" : ""}`} onClick={() => selectSection(id)}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {id === "apml" && <span className="nav-tag">LINK</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className={`nav-item settings-nav ${active === "settings" ? "active" : ""}`} onClick={() => selectSection("settings")}><Settings size={17} strokeWidth={1.8} /><span>Settings</span></button>
          <div className="private-card">
            <span className="private-icon"><Target size={16} /></span>
            <b>A space of your own</b>
            <p>Think clearly, keep track and make room for what matters.</p>
          </div>
          <div className="sidebar-foot"><span className="online-dot" /> Stored in this browser</div>
        </div>
      </aside>

      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation">
              {mobileNav ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={13} /><b>{sectionTitle}</b></div>
          </div>
          <div className="topbar-right">
            <span className="today-label"><CalendarDays size={14} />{dateLabel}</span>
            <span className="avatar" aria-label="Personal workspace">N</span>
          </div>
        </header>

        <div className="page-content">
          {active === "home" && (
            <div className="home-page">
              <section className="home-heading">
                <div className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL SPACE</div>
                <h1>{greeting}</h1>
                <p className="lead">A little more clarity, one day at a time.</p>
              </section>

              <section className="ask-card">
                <div className="ask-card-top">
                  <span className="ask-mark"><Sparkles size={17} /></span>
                  <div><b>What’s on your mind?</b><small>Your space to ask, think and organise.</small></div>
                  <span className="soon-tag">AI · COMING NEXT</span>
                </div>
                <div className="ask-placeholder">
                  <span>Ask NOVA anything…</span>
                  <button type="button" disabled aria-label="Ask NOVA is coming soon"><ArrowUpRight size={17} /></button>
                </div>
                <p className="ask-footnote">NOVA conversations will be connected in a later phase.</p>
              </section>

              <div className="quick-actions" aria-label="Quick actions">
                <button className="quick-action" onClick={startNote}><span className="quick-icon violet"><Plus size={17} /></span><span><b>New note</b><small>Capture a thought</small></span><ChevronRight size={15} /></button>
                <button className="quick-action" onClick={() => selectSection("tasks")}><span className="quick-icon blue"><ListTodo size={17} /></span><span><b>Tasks</b><small>Plan what’s next</small></span><ChevronRight size={15} /></button>
                <button className="quick-action" onClick={() => selectSection("reminders")}><span className="quick-icon amber"><Bell size={17} /></span><span><b>Reminders</b><small>Keep it in mind</small></span><ChevronRight size={15} /></button>
              </div>

              <div className="home-columns">
                <section className="content-panel day-panel">
                  <div className="panel-heading"><div><span className="eyebrow">A GENTLE OVERVIEW</span><h2>Your day</h2></div><span className="panel-count">2 spaces</span></div>
                  <div className="overview-line"><span className="overview-icon blue"><ListTodo size={16} /></span><div><b>Tasks</b><small>Task planning is coming next.</small></div><span className="status-label">UP NEXT</span></div>
                  <div className="overview-line"><span className="overview-icon amber"><Bell size={16} /></span><div><b>Reminders</b><small>Time-based reminders are coming next.</small></div><span className="status-label">UP NEXT</span></div>
                </section>
                <section className="content-panel recent-panel">
                  <div className="panel-heading"><div><span className="eyebrow">YOUR MEMORY SPACE</span><h2>Recent notes</h2></div><button className="text-button" onClick={() => selectSection("notes")}>View all <ArrowUpRight size={14} /></button></div>
                  {notes.length ? (
                    <div className="recent-list">
                      {notes.slice(0, 3).map((note) => (
                        <article className="recent-note" key={note.id}>
                          <span className="note-glyph"><StickyNote size={15} /></span>
                          <div><p>{note.text}</p><small>{note.date}</small></div>
                        </article>
                      ))}
                    </div>
                  ) : <EmptyState icon={StickyNote} title="A clean page" detail="Save your first thought and it will appear here." />}
                </section>
              </div>

              <section className="capture-inline">
                <div><span className="eyebrow">QUICK CAPTURE</span><h2>Save a thought before it slips away.</h2></div>
                <form onSubmit={saveNote}>
                  <textarea value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="Write a thought, an idea or something to remember…" aria-label="Write a note" />
                  <div className="capture-bottom"><span><Command size={13} /> Saved only in this browser</span><button className="primary-button" type="submit" disabled={!noteText.trim()}><Plus size={15} /> Save note</button></div>
                </form>
              </section>
            </div>
          )}

          {active === "notes" && (
            <section className="section-page">
              <SectionIntro eyebrow="YOUR MEMORY SPACE" title="Notes" description="Keep useful thoughts, ideas and little details in one place." action={<span className="count-pill">{notes.length} {notes.length === 1 ? "note" : "notes"}</span>} />
              <section className="capture-card">
                <form onSubmit={saveNote}>
                  <textarea ref={noteInput} value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="Write something worth remembering…" aria-label="Write a note" />
                  <div className="capture-bottom"><span>Private to this browser</span><button className="primary-button" type="submit" disabled={!noteText.trim()}><Plus size={15} /> Save note</button></div>
                </form>
              </section>
              <div className="notes-toolbar"><div className="search-field"><Search size={15} /><input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Search your notes…" aria-label="Search notes" /></div><span className="subtle-label">MOST RECENT</span></div>
              <section className="notes-card">
                {filteredNotes.length ? <div className="note-list">{filteredNotes.map((note) => (
                  <article className="note-row" key={note.id}><span className="note-bullet"><StickyNote size={15} /></span><div className="note-copy"><p>{note.text}</p><small>{note.date}</small></div><button className="remove-note" onClick={() => removeNote(note.id)} aria-label="Delete note"><Trash2 size={15} /></button></article>
                ))}</div> : <EmptyState icon={StickyNote} title={searchText ? "No matching notes" : "Your notes start here"} detail={searchText ? "Try another word or phrase." : "Save a thought above and it will stay in this browser."} />}
              </section>
            </section>
          )}

          {active === "ask" && <section className="section-page"><SectionIntro eyebrow="THINK IT THROUGH" title="Ask NOVA" description="A dedicated space for questions, ideas and getting things organised." /><div className="conversation-preview"><span className="conversation-icon"><Sparkles size={21} /></span><h2>Your conversation space is being prepared.</h2><p>AI conversations are not connected yet. This space will become available in a later phase, once its capabilities and privacy controls are ready.</p></div></section>}

          {active === "reminders" && <section className="section-page"><SectionIntro eyebrow="DON’T LET IT SLIP" title="Reminders" description="A gentle nudge at the right moment." /><div className="feature-placeholder"><EmptyState icon={Bell} title="Reminders are coming next" detail="We’ll add dates, times and notification delivery in a dedicated step. Nothing is scheduled yet." /></div></section>}

          {active === "tasks" && <section className="section-page"><SectionIntro eyebrow="MAKE ROOM FOR PROGRESS" title="Tasks" description="Turn intentions into small, manageable steps." /><div className="feature-placeholder"><EmptyState icon={ListTodo} title="Your task list is being prepared" detail="Task creation, priorities, due dates and completion tracking will come in the next phase." /></div></section>}

          {active === "memory" && <section className="section-page"><SectionIntro eyebrow="THINGS WORTH KEEPING" title="Memory" description="A home for the information you want NOVA to help you remember." /><div className="feature-placeholder"><EmptyState icon={Brain} title="Memory is not connected yet" detail="Your existing notes remain safe in this browser. A separate memory system will be designed before anything is stored here." /></div></section>}

          {active === "apml" && <section className="section-page"><SectionIntro eyebrow="CONNECTED PROJECT" title="APML intelligence" description="A focused view of useful insights from your APML Portal." /><div className="apml-placeholder"><span className="apml-symbol"><Activity size={20} /></span><div><b>APML connection will be added securely</b><p>Analytics will be connected through a protected server integration in a later phase. No APML password or secret will be stored in this browser app.</p></div><span className="coming-tag">IN SETUP</span></div><div className="apml-preview-grid"><div><small>VISITORS</small><strong>—</strong><span>Awaiting connection</span></div><div><small>PDF GENERATED</small><strong>—</strong><span>Awaiting connection</span></div><div><small>MEDIA DOWNLOADS</small><strong>—</strong><span>Awaiting connection</span></div></div></section>}

          {active === "settings" && <section className="section-page"><SectionIntro eyebrow="YOUR PREFERENCES" title="Settings" description="A few details about how this NOVA workspace currently works." /><div className="settings-list"><div><span><b>Appearance</b><small>Premium dark</small></span><span className="setting-value">DARK</span></div><div><span><b>Storage</b><small>Notes are stored in this browser</small></span><span className="setting-value">LOCAL</span></div><div><span><b>Sign-in</b><small>Temporarily disabled while NOVA is being built</small></span><span className="setting-value">OFF</span></div></div></section>}
        </div>

        <footer className="app-footer"><span><span className="footer-spark">✳</span> NOVA <i>·</i> Your personal space</span><span>Less noise. More clarity.</span></footer>
      </main>

      {toast && <div className="toast" role="status"><Check size={15} />{toast}</div>}
    </div>
  );
}
