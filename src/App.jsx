import { useState } from "react";
import {
  Activity, ArrowUpRight, Bell, CalendarDays, ChevronDown, CircleHelp,
  Clock3, Gauge, LayoutDashboard, Menu, MessageSquareText, MoreHorizontal,
  Search, ShieldCheck, Sparkles, Users, X
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "My teams", icon: Users },
  { label: "Performance", icon: Gauge },
  { label: "Coaching", icon: MessageSquareText },
  { label: "Reminders", icon: Bell }
];

const metrics = [
  { label: "Team productivity", value: "7.8", unit: "tickets / hr", change: "+4.2%", icon: Activity },
  { label: "Quality score", value: "94.6", unit: "%", change: "+1.8%", icon: ShieldCheck },
  { label: "Customer satisfaction", value: "91.2", unit: "%", change: "+2.4%", icon: Sparkles },
  { label: "Average handle time", value: "6m 42s", unit: "", change: "−3.1%", icon: Clock3 }
];

const agents = [
  { initials: "AM", name: "Alex Morgan", quality: 98, productivity: 8.4, status: "On track", tone: "green" },
  { initials: "JL", name: "Jamie Lee", quality: 96, productivity: 8.1, status: "On track", tone: "green" },
  { initials: "SR", name: "Sam Rivera", quality: 89, productivity: 7.2, status: "Needs support", tone: "amber" },
  { initials: "KT", name: "Kai Thompson", quality: 93, productivity: 7.6, status: "On track", tone: "green" }
];

const coaching = [
  { initials: "SR", name: "Sam Rivera", detail: "Quality score is trending below the team target.", tag: "Quality", tone: "amber", due: "Today" },
  { initials: "KT", name: "Kai Thompson", detail: "A follow-up on the latest coaching commitment is due.", tag: "Follow-up", tone: "blue", due: "Tomorrow" }
];

function Brand() {
  return <div className="brand"><div className="brand-mark">e<span>✦</span></div><b>elevate</b></div>;
}

function MetricCard({ metric }) {
  const Icon = metric.icon;
  return <article className="metric-card">
    <div className="metric-top"><span>{metric.label}</span><i><Icon size={17} /></i></div>
    <div className="metric-value">{metric.value}<small>{metric.unit}</small></div>
    <div className="metric-foot"><b><ArrowUpRight size={13} /> {metric.change}</b><span>vs. previous week</span></div>
  </article>;
}

function App() {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [period, setPeriod] = useState("Last 14 days");
  const [notifications, setNotifications] = useState(false);
  const descriptions = {
    Overview: "A clear picture of how your people and team are doing.",
    "My teams": "See your teams and the people who make them stronger.",
    Performance: "Understand performance trends with context, not just numbers.",
    Coaching: "Turn meaningful observations into practical development.",
    Reminders: "Keep important tasks visible and on track."
  };

  return <div className="app-shell">
    <aside className={mobileOpen ? "sidebar open" : "sidebar"}>
      <div className="sidebar-head"><Brand /><button className="icon-btn close-nav" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={19} /></button></div>
      <button className="workspace"><span className="workspace-icon">N</span><span><b>Northstar Support</b><small>Workspace</small></span><ChevronDown size={15} /></button>
      <p className="nav-label">WORKSPACE</p>
      <nav>{navigation.map(({ label, icon: Icon }) => <button key={label} onClick={() => { setActive(label); setMobileOpen(false); }} className={active === label ? "nav-item selected" : "nav-item"}><Icon size={18} /><span>{label}</span>{label === "Reminders" && <em>3</em>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><CircleHelp size={18} /><span><b>Need a hand?</b><small>Visit the help center</small></span><ArrowUpRight size={14} /></div>
        <div className="account"><span className="avatar">HC</span><span><b>Holden Comanda</b><small>Organization admin</small></span><MoreHorizontal size={18} /></div>
      </div>
    </aside>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
    <main className="main">
      <header className="topbar">
        <div className="crumb"><button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button><span>Workspace</span><i>/</i><b>{active}</b></div>
        <div className="top-actions"><button className="search"><Search size={16} /><span>Search anything</span><kbd>⌘ K</kbd></button><div className="notification-wrap"><button className="icon-btn" aria-label="Notifications" onClick={() => setNotifications(!notifications)}><Bell size={18} /><i className="notification-dot" /></button>{notifications && <div className="notification-pop"><b>You're all caught up</b><span>New updates will appear here.</span></div>}</div><span className="avatar">HC</span></div>
      </header>
      <div className="content">
        <section className="welcome">
          <div><div className="eyebrow"><i /> MONDAY, MAY 19, 2025</div><h1>{active === "Overview" ? "Good morning, Holden" : active}</h1><p>{descriptions[active]}</p></div>
          <button className="date-button"><CalendarDays size={16} /> May 06 – May 19 <ChevronDown size={14} /></button>
        </section>
        <div className="demo-banner"><Sparkles size={15} /><span><b>Preview workspace</b> · Sample data is shown to demonstrate the Elevate experience.</span></div>
        <section className="section">
          <div className="section-head"><div><h2>Team snapshot</h2><p>Key signals from your team's latest reporting period.</p></div><button className="select" onClick={() => setPeriod(period === "Last 14 days" ? "This month" : "Last 14 days")}>{period}<ChevronDown size={14} /></button></div>
          <div className="metrics">{metrics.map(m => <MetricCard key={m.label} metric={m} />)}</div>
        </section>
        <div className="dashboard-grid">
          <section className="panel"><div className="panel-head"><div><h2>Productivity trend</h2><p>Team output over time</p></div><button className="icon-btn" aria-label="More chart options"><MoreHorizontal size={19} /></button></div>
            <div className="chart-summary"><div><b>7.8</b><span> average tickets per hour</span></div><strong><ArrowUpRight size={14} /> 4.2%</strong></div>
            <div className="chart"><div className="chart-guides"><span>10</span><span>8</span><span>6</span><span>4</span></div><div className="bars">{[42,55,48,64,59,72,67,78,70,86,76,92,83,96].map((h,i) => <i key={i} className={i === 13 ? "bar current" : "bar"} style={{height: h + "%"}} />)}</div></div>
            <div className="chart-labels"><span>May 06</span><span>May 09</span><span>May 12</span><span>May 15</span><span>May 19</span></div>
          </section>
          <section className="panel"><div className="panel-head"><div><h2>Coaching to review</h2><p>People who may benefit from a check-in</p></div><span className="count">2</span></div>
            <div className="coaching-list">{coaching.map(c => <div className="coaching-row" key={c.name}><span className="person-avatar">{c.initials}</span><div className="coaching-copy"><b>{c.name}</b><p>{c.detail}</p><small className={c.tone}>{c.tag}</small></div><time>{c.due}</time></div>)}</div>
            <button className="text-link" onClick={() => setActive("Coaching")}>View coaching overview <ArrowUpRight size={14} /></button>
          </section>
        </div>
        <section className="panel team-panel"><div className="panel-head"><div><h2>Team performance</h2><p>A quick look at individual performance indicators.</p></div><button className="view-team" onClick={() => setActive("My teams")}>View team <ArrowUpRight size={14} /></button></div>
          <div className="table-scroll"><table><thead><tr><th>TEAM MEMBER</th><th>QUALITY</th><th>PRODUCTIVITY</th><th>STATUS</th><th /></tr></thead><tbody>{agents.map(a => <tr key={a.name}><td><div className="member"><span className="person-avatar">{a.initials}</span><b>{a.name}<small>Customer Support</small></b></div></td><td><div className="quality"><b>{a.quality}%</b><i><span style={{width:a.quality+"%"}} /></i></div></td><td><b className="prod">{a.productivity.toFixed(1)} <small>tickets/hr</small></b></td><td><span className={"status " + a.tone}><i />{a.status}</span></td><td><button className="icon-btn" aria-label={"More options for " + a.name}><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table></div>
          <div className="table-foot"><span>Showing 4 of 18 team members</span><button onClick={() => setActive("My teams")}>See all members <ArrowUpRight size={13} /></button></div>
        </section>
        <footer><span>Elevate <i>·</i> Understand performance. Empower people.</span><span>Created with care by <b>Holden</b> ✦</span></footer>
      </div>
    </main>
  </div>;
}

export default App;
