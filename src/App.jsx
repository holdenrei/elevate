import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, CircleHelp, Clock3, Gauge, LayoutDashboard, Menu,
  MessageSquareText, MoreHorizontal, Search, ShieldCheck, Sparkles,
  Users, X, Target, ClipboardCheck, Plus, Filter
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "My teams", icon: Users },
  { label: "Performance", icon: Gauge },
  { label: "Coaching", icon: MessageSquareText },
  { label: "Reminders", icon: Bell }
];

const initialAgents = [
  { id: 1, initials: "AM", name: "Alex Morgan", role: "Customer Support", quality: 98, productivity: 8.4, csat: 96, aht: "5m 48s", status: "On track", tone: "green" },
  { id: 2, initials: "JL", name: "Jamie Lee", role: "Customer Support", quality: 96, productivity: 8.1, csat: 94, aht: "6m 02s", status: "On track", tone: "green" },
  { id: 3, initials: "SR", name: "Sam Rivera", role: "Customer Support", quality: 89, productivity: 7.2, csat: 91, aht: "7m 18s", status: "Needs support", tone: "amber" },
  { id: 4, initials: "KT", name: "Kai Thompson", role: "Customer Support", quality: 93, productivity: 7.6, csat: 92, aht: "6m 35s", status: "On track", tone: "green" }
];

const initialCoaching = [
  { id: 1, initials: "SR", name: "Sam Rivera", detail: "Quality score is below the sample team target. Review recent evaluations together.", tag: "Quality", tone: "amber", due: "Today", done: false },
  { id: 2, initials: "KT", name: "Kai Thompson", detail: "A follow-up on the latest coaching commitment is due.", tag: "Follow-up", tone: "blue", due: "Tomorrow", done: false }
];

const initialTasks = [
  { id: 1, title: "Review assigned learning courses", detail: "Before your next rest day", due: "Today", done: false },
  { id: 2, title: "Acknowledge pending QA evaluations", detail: "Confirm that you have reviewed the evaluation", due: "Today", done: false },
  { id: 3, title: "Review coaching commitments", detail: "Check progress on your active action plan", due: "Tomorrow", done: true },
  { id: 4, title: "Read team announcements", detail: "Stay up to date with team information", due: "Tomorrow", done: false }
];

function Brand() {
  return <div className="brand"><div className="brand-mark">e<span>✦</span></div><b>elevate</b></div>;
}

function MetricCard({ label, value, unit, change, icon: Icon, negative = false }) {
  return <article className="metric-card">
    <div className="metric-top"><span>{label}</span><i><Icon size={17} /></i></div>
    <div className="metric-value">{value}<small>{unit}</small></div>
    <div className="metric-foot"><b className={negative ? "down" : ""}>{negative ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />} {change}</b><span>vs. previous period</span></div>
  </article>;
}

function EmptyState({ title, detail }) {
  return <div className="empty-state"><Sparkles size={22} /><b>{title}</b><p>{detail}</p></div>;
}

function App() {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [period, setPeriod] = useState("Last 14 days");
  const [notifications, setNotifications] = useState(false);
  const [query, setQuery] = useState("");
  const [agents, setAgents] = useState(initialAgents);
  const [coaching, setCoaching] = useState(initialCoaching);
  const [tasks, setTasks] = useState(initialTasks);
  const [showAddAgent, setShowAddAgent] = useState(false);
  const [newAgent, setNewAgent] = useState("");
  const descriptions = {
    Overview: "A clear picture of how your people and team are doing.",
    "My teams": "See your teams and the people who make them stronger.",
    Performance: "Understand performance trends with context, not just numbers.",
    Coaching: "Turn meaningful observations into practical development.",
    Reminders: "Keep important tasks visible and on track."
  };
  const filteredAgents = useMemo(() => agents.filter(a => a.name.toLowerCase().includes(query.toLowerCase())), [agents, query]);
  const completedTasks = tasks.filter(t => t.done).length;

  function addAgent(event) {
    event.preventDefault();
    const name = newAgent.trim();
    if (!name || agents.length >= 20) return;
    const initials = name.split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase()).join("");
    setAgents([...agents, { id: Date.now(), initials, name, role: "Customer Support", quality: null, productivity: null, csat: null, aht: "—", status: "Awaiting data", tone: "blue" }]);
    setNewAgent("");
    setShowAddAgent(false);
  }

  function toggleTask(id) {
    setTasks(current => current.map(task => task.id === id ? { ...task, done: !task.done } : task));
  }

  function toggleCoaching(id) {
    setCoaching(current => current.map(item => item.id === id ? { ...item, done: !item.done } : item));
  }

  return <div className="app-shell">
    <aside className={mobileOpen ? "sidebar open" : "sidebar"}>
      <div className="sidebar-head"><Brand /><button className="icon-btn close-nav" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={19} /></button></div>
      <button className="workspace"><span className="workspace-icon">N</span><span><b>Northstar Support</b><small>Preview workspace</small></span><ChevronDown size={15} /></button>
      <p className="nav-label">WORKSPACE</p>
      <nav>{navigation.map(({ label, icon: Icon }) => <button key={label} onClick={() => { setActive(label); setMobileOpen(false); setQuery(""); }} className={active === label ? "nav-item selected" : "nav-item"}><Icon size={18} /><span>{label}</span>{label === "Reminders" && <em>{tasks.filter(t => !t.done).length}</em>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><CircleHelp size={18} /><span><b>Need a hand?</b><small>Visit the help center</small></span><ArrowUpRight size={14} /></div>
        <div className="account"><span className="avatar">HC</span><span><b>Holden</b><small>Organization admin · Demo</small></span><MoreHorizontal size={18} /></div>
      </div>
    </aside>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
    <main className="main">
      <header className="topbar">
        <div className="crumb"><button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button><span>Workspace</span><i>/</i><b>{active}</b></div>
        <div className="top-actions"><label className="search"><Search size={16} /><input aria-label="Search team members" placeholder="Search team members" value={query} onChange={e => setQuery(e.target.value)} /><kbd>⌕</kbd></label><div className="notification-wrap"><button className="icon-btn" aria-label="Notifications" onClick={() => setNotifications(!notifications)}><Bell size={18} /><i className="notification-dot" /></button>{notifications && <div className="notification-pop"><b>You're all caught up</b><span>New updates will appear here.</span></div>}</div><span className="avatar">HC</span></div>
      </header>
      <div className="content">
        <section className="welcome">
          <div><div className="eyebrow"><i /> DEMO WORKSPACE · SAMPLE DATA</div><h1>{active === "Overview" ? "Good morning, Holden" : active}</h1><p>{descriptions[active]}</p></div>
          <button className="date-button" onClick={() => setPeriod(period === "Last 14 days" ? "This month" : "Last 14 days")}><CalendarDays size={16} /> {period} <ChevronDown size={14} /></button>
        </section>
        <div className="demo-banner"><Sparkles size={15} /><span><b>Interactive preview</b> · This workspace uses fictional sample data. Changes here are temporary and are not saved to a database.</span></div>

        {active === "Overview" && <>
          <section className="section"><div className="section-head"><div><h2>Team snapshot</h2><p>Illustrative signals from the selected reporting period.</p></div><span className="soft-tag">Sample metrics</span></div>
            <div className="metrics">
              <MetricCard label="Team productivity" value="7.8" unit="tickets / hr" change="+4.2%" icon={Activity}/>
              <MetricCard label="Quality score" value="94.6" unit="%" change="+1.8%" icon={ShieldCheck}/>
              <MetricCard label="Customer satisfaction" value="91.2" unit="%" change="+2.4%" icon={Sparkles}/>
              <MetricCard label="Average handle time" value="6m 42s" unit="" change="−3.1%" icon={Clock3}/>
            </div>
          </section>
          <div className="dashboard-grid">
            <section className="panel"><div className="panel-head"><div><h2>Productivity trend</h2><p>Illustrative team output over time</p></div><span className="soft-tag">Tickets / hour</span></div>
              <div className="chart-summary"><div><b>7.8</b><span> average tickets per hour</span></div><strong><ArrowUpRight size={14}/> 4.2%</strong></div>
              <div className="chart"><div className="chart-guides"><span>10</span><span>8</span><span>6</span><span>4</span></div><div className="bars">{[42,55,48,64,59,72,67,78,70,86,76,92,83,96].map((h,i)=><i key={i} className={i===13?"bar current":"bar"} style={{height:h+"%"}}/>)}</div></div>
              <div className="chart-labels"><span>Day 1</span><span>Day 4</span><span>Day 7</span><span>Day 10</span><span>Day 14</span></div>
            </section>
            <section className="panel"><div className="panel-head"><div><h2>Coaching to review</h2><p>Suggested check-ins for the team</p></div><span className="count">{coaching.filter(c=>!c.done).length}</span></div>
              <div className="coaching-list">{coaching.filter(c=>!c.done).map(c=><div className="coaching-row" key={c.id}><span className="person-avatar">{c.initials}</span><div className="coaching-copy"><b>{c.name}</b><p>{c.detail}</p><small className={c.tone}>{c.tag}</small></div><time>{c.due}</time></div>)}</div>
              {coaching.every(c=>c.done)&&<EmptyState title="All caught up" detail="There are no open sample coaching items."/>}
              <button className="text-link" onClick={()=>setActive("Coaching")}>View coaching overview <ArrowUpRight size={14}/></button>
            </section>
          </div>
          <section className="panel team-panel"><div className="panel-head"><div><h2>Team performance</h2><p>A quick look at individual performance indicators.</p></div><button className="view-team" onClick={()=>setActive("My teams")}>View team <ArrowUpRight size={14}/></button></div><AgentTable agents={agents.slice(0,4)}/></section>
        </>}

        {active === "My teams" && <section className="panel page-panel">
          <div className="panel-head"><div><h2>Northstar Support</h2><p>One demo team · Maximum capacity: 20 active agents</p></div><button className="primary-btn" onClick={()=>setShowAddAgent(!showAddAgent)}><Plus size={15}/> Add agent</button></div>
          <div className="team-summary"><div><span>Team leader</span><b>Unassigned in preview</b></div><div><span>Team members</span><b>{agents.length} / 20</b></div><div><span>Available seats</span><b>{20-agents.length}</b></div></div>
          {showAddAgent&&<form className="add-agent-form" onSubmit={addAgent}><label>Agent's full name<input autoFocus value={newAgent} onChange={e=>setNewAgent(e.target.value)} placeholder="e.g. Taylor Morgan" required/></label><button className="primary-btn" type="submit" disabled={agents.length>=20}>Add to demo team</button><button className="plain-btn" type="button" onClick={()=>setShowAddAgent(false)}>Cancel</button></form>}
          <div className="table-toolbar"><span>{filteredAgents.length} team members</span><span><Filter size={13}/> Search using the top bar</span></div><AgentTable agents={filteredAgents}/>
          {agents.length>=20&&<p className="limit-note">This demo team has reached its 20-person capacity.</p>}
        </section>}

        {active === "Performance" && <section className="page-stack">
          <div className="metrics">
            <MetricCard label="Productivity (DPH)" value="7.8" unit="tickets / hr" change="+4.2%" icon={Activity}/>
            <MetricCard label="Average handle time" value="6m 42s" unit="" change="−3.1%" icon={Clock3}/>
            <MetricCard label="CSAT" value="91.2" unit="%" change="+2.4%" icon={Sparkles}/>
            <MetricCard label="Quality assurance" value="94.6" unit="%" change="+1.8%" icon={ShieldCheck}/>
          </div>
          <section className="panel page-panel"><div className="panel-head"><div><h2>Performance by agent</h2><p>Illustrative results only. Actual KPI definitions and targets must be configured by each organization.</p></div><span className="soft-tag">Demo period</span></div><AgentTable agents={filteredAgents}/><div className="info-note"><Target size={16}/><span><b>Fair scoring principle</b> Missing surveys or evaluations should show as insufficient data, not a zero score or automatic failure.</span></div></section>
        </section>}

        {active === "Coaching" && <section className="panel page-panel"><div className="panel-head"><div><h2>Coaching workspace</h2><p>Constructive prompts for human-led conversations.</p></div><span className="soft-tag">Illustrative recommendations</span></div>
          {coaching.map(c=><article className={c.done?"coaching-card completed":"coaching-card"} key={c.id}><div className="coaching-card-top"><span className="person-avatar">{c.initials}</span><div><b>{c.name}</b><small>{c.tag} · Follow-up {c.due.toLowerCase()}</small></div><span className={c.done?"status green":"status amber"}><i/>{c.done?"Reviewed":"Needs review"}</span></div><p>{c.detail}</p><div className="coaching-prompt"><b>Suggested reflection question</b><span>What part of this work feels most challenging, and what support or practice would make the next attempt easier?</span></div><button className="plain-btn" onClick={()=>toggleCoaching(c.id)}>{c.done?<Check size={14}/>:<ClipboardCheck size={14}/>} {c.done?"Mark as open":"Mark reviewed"}</button></article>)}
          <div className="info-note"><Sparkles size={16}/><span>AI coaching is planned for a later milestone. These are static demo prompts, not AI-generated assessments. Leaders remain responsible for consequential decisions.</span></div>
        </section>}

        {active === "Reminders" && <section className="panel page-panel"><div className="panel-head"><div><h2>Before your rest day</h2><p>A sample checklist for an agent's last scheduled workday.</p></div><span className="soft-tag">{completedTasks} of {tasks.length} completed</span></div>
          <div className="progress-track"><i style={{width:(completedTasks/tasks.length*100)+"%"}}/></div>
          <div className="reminder-list">{tasks.map(t=><label className={t.done?"reminder-item done":"reminder-item"} key={t.id}><input type="checkbox" checked={t.done} onChange={()=>toggleTask(t.id)}/><span className="fake-check">{t.done&&<Check size={13}/>}</span><span className="reminder-copy"><b>{t.title}</b><small>{t.detail}</small></span><time>{t.due}</time></label>)}</div>
          <div className="info-note"><Bell size={16}/><span>In the real application, reminders will be calculated from each agent's own shift pattern, rest days, timezone, and approved schedule changes. This preview does not send notifications.</span></div>
        </section>}
        <footer><span>Elevate <i>·</i> Understand performance. Empower people.</span><span>Created with care by <b>Holden</b> ✦</span></footer>
      </div>
    </main>
  </div>;
}

function AgentTable({agents}) {
  return <div className="table-scroll"><table><thead><tr><th>TEAM MEMBER</th><th>QUALITY</th><th>PRODUCTIVITY</th><th>CSAT</th><th>STATUS</th></tr></thead><tbody>{agents.map(a=><tr key={a.id}><td><div className="member"><span className="person-avatar">{a.initials}</span><b>{a.name}<small>{a.role}</small></b></div></td><td>{a.quality===null?<span className="muted-value">No data</span>:<div className="quality"><b>{a.quality}%</b><i><span style={{width:a.quality+"%"}}/></i></div>}</td><td><b className="prod">{a.productivity===null?"—":a.productivity.toFixed(1)} <small>{a.productivity===null?"":"tickets/hr"}</small></b></td><td>{a.csat===null?<span className="muted-value">No data</span>:a.csat+"%"}</td><td><span className={"status "+a.tone}><i/>{a.status}</span></td></tr>)}</tbody></table></div>;
}

export default App;
