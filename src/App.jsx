import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, CircleHelp, ClipboardCheck, Clock3, Gauge, LayoutDashboard,
  Menu, MessageSquareText, MoreHorizontal, Search, ShieldCheck, Sparkles,
  Users, X, Target, Plus, Filter, Eye, EyeOff, LockKeyhole, ArrowLeftRight,
  Trophy, UserRound, Settings, LogOut, Info
} from "lucide-react";

const agents = [
  { id: "a1", name: "Alex Morgan", initials: "AM", team: "Northstar", supervisor: "Jordan Lee", quality: 98, productivity: 8.4, csat: 96, aht: "5m 48s", status: "On track" },
  { id: "a2", name: "Jamie Lee", initials: "JL", team: "Northstar", supervisor: "Jordan Lee", quality: 96, productivity: 8.1, csat: 94, aht: "6m 02s", status: "On track" },
  { id: "a3", name: "Sam Rivera", initials: "SR", team: "Northstar", supervisor: "Jordan Lee", quality: 89, productivity: 7.2, csat: 91, aht: "7m 18s", status: "Needs support" },
  { id: "a4", name: "Kai Thompson", initials: "KT", team: "Northstar", supervisor: "Jordan Lee", quality: 93, productivity: 7.6, csat: 92, aht: "6m 35s", status: "On track" },
  { id: "a5", name: "Taylor Morgan", initials: "TM", team: "Daybreak", supervisor: "Casey Park", quality: 95, productivity: 7.9, csat: 95, aht: "6m 10s", status: "On track" },
  { id: "a6", name: "Riley Chen", initials: "RC", team: "Daybreak", supervisor: "Casey Park", quality: 91, productivity: 7.4, csat: 90, aht: "6m 44s", status: "On track" }
];
const supervisors = [{ id: "s1", name: "Jordan Lee", team: "Northstar", initials: "JL" }, { id: "s2", name: "Casey Park", team: "Daybreak", initials: "CP" }];
const navByRole = {
  admin: [{ label: "Overview", icon: LayoutDashboard }, { label: "Teams & agents", icon: Users }, { label: "Performance", icon: Gauge }, { label: "Coaching", icon: MessageSquareText }, { label: "Reminders", icon: Bell }, { label: "Organization", icon: Settings }],
  supervisor: [{ label: "Overview", icon: LayoutDashboard }, { label: "My team", icon: Users }, { label: "Performance", icon: Gauge }, { label: "Coaching", icon: MessageSquareText }, { label: "Reminders", icon: Bell }],
  agent: [{ label: "My overview", icon: LayoutDashboard }, { label: "Leaderboard", icon: Trophy }, { label: "My performance", icon: Activity }, { label: "My reminders", icon: Bell }]
};
const tasks = [
  { id: 1, title: "Review assigned learning courses", detail: "Complete any learning assigned to you before your next rest day.", due: "Today" },
  { id: 2, title: "Acknowledge pending QA evaluations", detail: "Confirm that you have reviewed the evaluation. Acknowledgment does not mean agreement.", due: "Today" },
  { id: 3, title: "Review coaching commitments", detail: "Check progress on your active development action plan.", due: "Tomorrow" }
];
const coaching = [
  { id: 1, agent: "Sam Rivera", initials: "SR", topic: "Quality consistency", due: "Today", detail: "Review recent evaluation themes together and identify one practical behavior to practice." },
  { id: 2, agent: "Kai Thompson", initials: "KT", topic: "Follow-up commitment", due: "Tomorrow", detail: "Check progress on the last coaching commitment and agree on the next support step." }
];

function Brand() { return <div className="brand"><div className="brand-mark">T<span>✦</span></div><b>Team Lead AI</b></div>; }
function Metric({ label, value, unit, change, icon: Icon, down = false }) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><i><Icon size={17}/></i></div><div className="metric-value">{value}<small>{unit}</small></div><div className="metric-foot"><b className={down ? "down" : ""}>{down ? <ArrowDownRight size={13}/> : <ArrowUpRight size={13}/>} {change}</b><span>vs. previous period</span></div></article>;
}
function Notice({ children, tone = "info" }) { return <div className={"info-note " + tone}><Info size={16}/><span>{children}</span></div>; }
function Avatar({ initials, large = false }) { return <span className={large ? "avatar large" : "person-avatar"}>{initials}</span>; }
function AgentTable({ rows, showSupervisor = false }) {
  return <div className="table-scroll"><table><thead><tr><th>AGENT</th>{showSupervisor && <th>TEAM</th>}<th>QUALITY</th><th>PRODUCTIVITY</th><th>CSAT</th><th>STATUS</th></tr></thead><tbody>{rows.map(a=><tr key={a.id}><td><div className="member"><Avatar initials={a.initials}/><b>{a.name}<small>Customer Support</small></b></div></td>{showSupervisor && <td>{a.team}</td>}<td><div className="quality"><b>{a.quality}%</b><i><span style={{width:a.quality+"%"}}/></i></div></td><td><b className="prod">{a.productivity.toFixed(1)} <small>tickets/hr</small></b></td><td>{a.csat}%</td><td><span className={"status " + (a.status === "On track" ? "" : "amber")}><i/>{a.status}</span></td></tr>)}</tbody></table></div>;
}
function App() {
  const [role, setRole] = useState("admin");
  const [preview, setPreview] = useState(false);
  const [previewFrom, setPreviewFrom] = useState("admin");
  const [supervisorId, setSupervisorId] = useState("s1");
  const [agentId, setAgentId] = useState("a1");
  const [active, setActive] = useState("Overview");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [checked, setChecked] = useState([3]);
  const [reviewed, setReviewed] = useState([]);
  const [period, setPeriod] = useState("Last 14 days");
  const [showSwitcher, setShowSwitcher] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const supervisor = supervisors.find(s => s.id === supervisorId) || supervisors[0];
  const agent = agents.find(a => a.id === agentId) || agents[0];
  const teamAgents = role === "supervisor" ? agents.filter(a => a.team === supervisor.team) : agents;
  const visibleAgents = useMemo(() => teamAgents.filter(a => (a.name + " " + a.team).toLowerCase().includes(search.toLowerCase())), [teamAgents, search]);
  const nav = navByRole[role];
  const roleName = role === "admin" ? "Organization Admin" : role === "supervisor" ? "Team Leader" : "Agent";
  const identity = role === "admin" ? "Holden" : role === "supervisor" ? supervisor.name : agent.name;
  const initials = role === "admin" ? "HC" : role === "supervisor" ? supervisor.initials : agent.initials;
  const openRole = (next) => {
    setPreviewFrom(role);
    if (next === "agent" && role === "supervisor") { const first = agents.find(a => a.team === supervisor.team); if (first) setAgentId(first.id); }
    setRole(next); setPreview(next !== "admin"); setActive(navByRole[next][0].label); setSearch(""); setShowSwitcher(false);
  };
  const goBack = () => { const destination = previewFrom === "supervisor" ? "supervisor" : "admin"; setRole(destination); setPreview(destination !== "admin"); setActive(navByRole[destination][0].label); setSearch(""); };
  const descriptions = {
    "Overview": "A clear picture of your organization and its people.",
    "Teams & agents": "Manage teams and explore organization-wide agent performance.",
    "My team": "Support your people with clear performance context and practical coaching.",
    "Performance": "Understand performance trends with context, not just numbers.",
    "Coaching": "Turn meaningful observations into practical development.",
    "Reminders": "Keep important tasks visible and on track.",
    "Organization": "Review organization settings and access foundations.",
    "My overview": "Your progress, recognition, and next steps in one place.",
    "Leaderboard": "Celebrate progress across your organization.",
    "My performance": "Understand your results and the measures behind them.",
    "My reminders": "Keep up with tasks scheduled around your work pattern."
  };
  const completed = checked.length;
  const toggleTask = id => setChecked(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const toggleReview = id => setReviewed(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const heading = active === "Overview" ? "Good morning, Holden" : active === "My overview" ? "Welcome back, " + agent.name.split(" ")[0] : active;

  return <div className="app-shell">
    <aside className={mobileOpen ? "sidebar open" : "sidebar"}>
      <div className="sidebar-head"><Brand/><button className="icon-btn close-nav" onClick={()=>setMobileOpen(false)} aria-label="Close navigation"><X size={19}/></button></div>
      <div className="workspace"><span className="workspace-icon">N</span><span><b>Northstar Support</b><small>Demo organization</small></span><ChevronDown size={15}/></div>
      <p className="nav-label">{role === "agent" ? "AGENT SPACE" : "WORKSPACE"}</p>
      <nav>{nav.map(({label,icon:Icon})=><button key={label} onClick={()=>{setActive(label);setMobileOpen(false);setSearch("");}} className={active===label?"nav-item selected":"nav-item"}><Icon size={18}/><span>{label}</span>{label.includes("reminder") && <em>{tasks.length-checked.length}</em>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={18}/><span><b>Need a hand?</b><small>Help and guidance</small></span><ArrowUpRight size={14}/></div><div className="account"><Avatar initials={initials}/><span><b>{identity}</b><small>{roleName} · Preview</small></span><MoreHorizontal size={18}/></div></div>
    </aside>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={()=>setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar">
        <div className="crumb"><button className="icon-btn menu-btn" onClick={()=>setMobileOpen(true)} aria-label="Open navigation"><Menu size={20}/></button><span>Northstar Support</span><i>/</i><b>{active}</b></div>
        <div className="top-actions">
          {role !== "agent" && <label className="search"><Search size={16}/><input aria-label="Search team members" placeholder="Search team members" value={search} onChange={e=>setSearch(e.target.value)}/></label>}
          <div className="notification-wrap"><button className="icon-btn" aria-label="Notifications" onClick={()=>setNotifications(!notifications)}><Bell size={18}/><i className="notification-dot"/></button>{notifications&&<div className="notification-pop"><b>You're all caught up</b><span>New updates will appear here.</span></div>}</div>
          {role !== "agent" && <button className="switcher-button" onClick={()=>setShowSwitcher(!showSwitcher)}><ArrowLeftRight size={15}/> <span>{role === "supervisor" ? "View as Agent" : "Switch access"}</span><ChevronDown size={13}/></button>}
          {showSwitcher && <div className="switcher-pop"><b>{role === "admin" ? "Preview another experience" : "Preview agent experience"}</b><small>This changes the preview only, not your signed-in identity.</small>{role === "admin" && <button onClick={()=>openRole("supervisor")}>Supervisor access</button>}<button onClick={()=>openRole("agent")}>Agent access</button></div>}
          <Avatar initials={initials} large/>
        </div>
      </header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow"><i/> DEMO WORKSPACE · SAMPLE DATA</div><h1>{heading}</h1><p>{descriptions[active]}</p></div><button className="date-button" onClick={()=>setPeriod(period==="Last 14 days"?"This month":"Last 14 days")}><CalendarDays size={16}/>{period}<ChevronDown size={14}/></button></section>
        {preview && <div className="preview-banner"><Eye size={16}/><span><b>Previewing {roleName} access</b> · You're viewing a sample {roleName.toLowerCase()} experience. Your actual account and permissions have not changed.</span><button onClick={goBack}><LogOut size={14}/> Return to Admin</button></div>}
        {role === "agent" && preview && <div className="profile-preview-select"><label>Preview agent profile <select value={agentId} onChange={e=>setAgentId(e.target.value)}>{agents.filter(a=>previewFrom === "supervisor" ? a.team === supervisor.team : true).map(a=><option key={a.id} value={a.id}>{a.name} · {a.team}</option>)}</select></label><span>{previewFrom === "supervisor" ? "Limited to your assigned team" : "Organization-wide demo profiles"}</span></div>}
        <div className="demo-banner"><Sparkles size={15}/><span><b>Interactive preview</b> · All names and performance figures are fictional. Changes are temporary and are not saved to a database.</span></div>

        {role === "admin" && active === "Overview" && <>
          <section className="section"><div className="section-head"><div><h2>Organization snapshot</h2><p>Illustrative signals across all demo teams.</p></div><span className="soft-tag">Sample metrics</span></div><div className="metrics">
            <Metric label="Active agents" value="6" unit="people" change="+2 this month" icon={Users}/>
            <Metric label="Team productivity" value="7.8" unit="tickets / hr" change="+4.2%" icon={Activity}/>
            <Metric label="Quality score" value="94.6" unit="%" change="+1.8%" icon={ShieldCheck}/>
            <Metric label="Customer satisfaction" value="92.7" unit="%" change="+2.4%" icon={Sparkles}/>
          </div></section>
          <div className="dashboard-grid"><section className="panel"><div className="panel-head"><div><h2>Productivity trend</h2><p>Illustrative team output over time</p></div><span className="soft-tag">Tickets / hour</span></div><div className="chart-summary"><div><b>7.8</b><span> average tickets per hour</span></div><strong><ArrowUpRight size={14}/> 4.2%</strong></div><div className="chart"><div className="chart-guides"><span>10</span><span>8</span><span>6</span><span>4</span></div><div className="bars">{[42,55,48,64,59,72,67,78,70,86,76,92,83,96].map((h,i)=><i key={i} className={i===13?"bar current":"bar"} style={{height:h+"%"}}/>)}</div></div><div className="chart-labels"><span>Day 1</span><span>Day 4</span><span>Day 7</span><span>Day 10</span><span>Day 14</span></div></section>
            <section className="panel"><div className="panel-head"><div><h2>Teams at a glance</h2><p>Organization-wide team overview</p></div><span className="count">2 teams</span></div>{supervisors.map(s=><div className="coaching-row" key={s.id}><Avatar initials={s.initials}/><div className="coaching-copy"><b>{s.team}</b><p>Team Leader: {s.name} · {agents.filter(a=>a.team===s.team).length} agents</p></div><button className="text-link" onClick={()=>{setSupervisorId(s.id);openRole("supervisor");}}>Preview <ArrowUpRight size={13}/></button></div>)}</section></div>
          <section className="panel team-panel"><div className="panel-head"><div><h2>Organization leaderboard</h2><p>Approved performance indicators visible to agents in this demo.</p></div><button className="view-team" onClick={()=>setActive("Teams & agents")}>View all agents <ArrowUpRight size={14}/></button></div><AgentTable rows={agents} showSupervisor/></section>
        </>}
        {role === "admin" && active === "Teams & agents" && <section className="panel page-panel"><div className="panel-head"><div><h2>Teams and agent profiles</h2><p>Organization-managed profiles and team assignments.</p></div><span className="soft-tag">6 demo agents</span></div><div className="team-summary"><div><span>Teams</span><b>2</b></div><div><span>Team leaders</span><b>2</b></div><div><span>Agent profiles</span><b>6</b></div></div><AgentTable rows={visibleAgents} showSupervisor/></section>}
        {role !== "agent" && active === "Performance" && <section className="page-stack"><div className="metrics"><Metric label="Productivity (DPH)" value="7.8" unit="tickets / hr" change="+4.2%" icon={Activity}/><Metric label="Average handle time" value="6m 42s" unit="" change="−3.1%" icon={Clock3}/><Metric label="CSAT" value="92.7" unit="%" change="+2.4%" icon={Sparkles}/><Metric label="Quality assurance" value="94.6" unit="%" change="+1.8%" icon={ShieldCheck}/></div><section className="panel page-panel"><div className="panel-head"><div><h2>{role==="admin"?"Organization performance":"Team performance"}</h2><p>{role==="admin"?"All teams and approved performance measures.":"Only agents assigned to your team are shown."}</p></div><span className="soft-tag">Demo period</span></div><AgentTable rows={visibleAgents} showSupervisor={role==="admin"}/><Notice><b>Fair scoring principle.</b> Missing surveys or evaluations are shown as insufficient data, not a zero score or automatic failure.</Notice></section></section>}
        {role !== "agent" && (active === "Coaching" || active === "Reminders") && <section className="panel page-panel"><div className="panel-head"><div><h2>{active==="Coaching"?"Private coaching workspace":"Team reminder overview"}</h2><p>{active==="Coaching"?"Private notes and follow-ups are restricted to authorized leaders.":"Reminder timing follows each agent's own schedule."}</p></div><span className="soft-tag">Supervisor / Admin only</span></div>{active==="Coaching"?coaching.map(c=><article className="coaching-card" key={c.id}><div className="coaching-card-top"><Avatar initials={c.initials}/><div><b>{c.agent}</b><small>{c.topic} · Follow-up {c.due.toLowerCase()}</small></div><span className="status amber"><i/>Needs review</span></div><p>{c.detail}</p><button className="plain-btn" onClick={()=>toggleReview(c.id)}>{reviewed.includes(c.id)?<Check size={14}/>:<ClipboardCheck size={14}/>} {reviewed.includes(c.id)?"Reviewed in this preview":"Mark reviewed"}</button></article>):<><div className="team-summary"><div><span>Due today</span><b>4 reminders</b></div><div><span>Completed</span><b>2 of 4</b></div><div><span>Schedule basis</span><b>Individual shifts</b></div></div><p className="muted-value">This preview does not send notifications or access real schedules.</p></>}</section>}
        {role === "admin" && active === "Organization" && <section className="panel page-panel"><div className="panel-head"><div><h2>Organization settings</h2><p>Access and workspace configuration preview.</p></div><span className="soft-tag">Not connected</span></div><div className="settings-row"><div><b>Agent portal access</b><small>Shared organization PIN, managed by an Admin.</small></div><span className="soft-tag">Planned</span></div><div className="settings-row"><div><b>Supervisor invitations</b><small>Invite team leaders using their email address.</small></div><span className="soft-tag">Planned</span></div><div className="settings-row"><div><b>Performance visibility</b><small>Approved scores are visible to agents; private coaching and QA details remain restricted.</small></div><span className="soft-tag">Policy defined</span></div><Notice>These controls are visual placeholders. No PIN, invitation, or organization setting is active yet.</Notice></section>}
        {role === "supervisor" && active === "Overview" && <><section className="section"><div className="section-head"><div><h2>{supervisor.team} team snapshot</h2><p>Only your assigned team is included in this view.</p></div><span className="soft-tag">Sample metrics</span></div><div className="metrics"><Metric label="Team members" value="4" unit="agents" change="No change" icon={Users}/><Metric label="Productivity" value="7.8" unit="tickets / hr" change="+4.2%" icon={Activity}/><Metric label="Quality score" value="94.0" unit="%" change="+1.4%" icon={ShieldCheck}/><Metric label="CSAT" value="93.3" unit="%" change="+2.1%" icon={Sparkles}/></div></section><section className="panel team-panel"><div className="panel-head"><div><h2>Your team</h2><p>Agent performance visible within your assigned team.</p></div><button className="view-team" onClick={()=>setActive("My team")}>View team <ArrowUpRight size={14}/></button></div><AgentTable rows={agents.filter(a=>a.team===supervisor.team)}/></section></>}
        {role === "supervisor" && active === "My team" && <section className="panel page-panel"><div className="panel-head"><div><h2>{supervisor.team}</h2><p>Team Leader: {supervisor.name} · {agents.filter(a=>a.team===supervisor.team).length} assigned agents</p></div><span className="soft-tag">Team scope</span></div><AgentTable rows={visibleAgents}/><Notice>Supervisors can view private coaching and QA details only for agents in their assigned teams. This demo uses sample records.</Notice></section>}
        {role === "agent" && active === "My overview" && <><section className="section"><div className="section-head"><div><h2>Your performance snapshot</h2><p>Illustrative personal results for the current period.</p></div><span className="soft-tag">Sample metrics</span></div><div className="metrics"><Metric label="Quality score" value={agent.quality} unit="%" change="+2.0%" icon={ShieldCheck}/><Metric label="Productivity" value={agent.productivity} unit="tickets / hr" change="+3.4%" icon={Activity}/><Metric label="CSAT" value={agent.csat} unit="%" change="+1.5%" icon={Sparkles}/><Metric label="Average handle time" value={agent.aht} unit="" change="−2.1%" icon={Clock3}/></div></section><section className="panel page-panel"><div className="panel-head"><div><h2>Your next steps</h2><p>Tasks and development reminders for your schedule.</p></div><button className="text-link" onClick={()=>setActive("My reminders")}>View reminders <ArrowUpRight size={13}/></button></div><div className="reminder-list">{tasks.slice(0,2).map(t=><div className="reminder-item" key={t.id}><span className="fake-check">{checked.includes(t.id)&&<Check size={13}/>}</span><span className="reminder-copy"><b>{t.title}</b><small>{t.detail}</small></span><time>{checked.includes(t.id)?"Done":t.due}</time></div>)}</div></section></>}
        {role === "agent" && active === "Leaderboard" && <section className="panel page-panel"><div className="panel-head"><div><h2>Organization leaderboard</h2><p>Approved scores are visible to agents across this organization.</p></div><span className="soft-tag">Demo rankings</span></div><div className="leaderboard-list">{[...agents].sort((a,b)=>b.quality-a.quality).map((a,i)=><div className="leaderboard-row" key={a.id}><b className="rank">{String(i+1).padStart(2,"0")}</b><Avatar initials={a.initials}/><div className="coaching-copy"><b>{a.name}{a.id===agent.id?" · You":""}</b><p>{a.team} team</p></div><strong>{a.quality}% <small>Quality</small></strong></div>)}</div><Notice>Leaderboard shows approved performance indicators only. Private coaching notes, QA evaluation details, disciplinary records, contact details, and employee identifiers are not shown.</Notice></section>}
        {role === "agent" && active === "My performance" && <section className="panel page-panel"><div className="panel-head"><div><h2>Your performance details</h2><p>Understand the measures that contribute to your score.</p></div><span className="soft-tag">Personal view</span></div><div className="team-summary"><div><span>Quality</span><b>{agent.quality}%</b></div><div><span>Productivity</span><b>{agent.productivity} / hr</b></div><div><span>CSAT</span><b>{agent.csat}%</b></div></div><Notice>Only your approved performance summary is displayed here. Detailed QA evaluations and private coaching records remain available to authorized leaders.</Notice></section>}
        {role === "agent" && active === "My reminders" && <section className="panel page-panel"><div className="panel-head"><div><h2>Before your next rest day</h2><p>Complete these tasks based on your own work schedule.</p></div><span className="soft-tag">{completed} of {tasks.length} completed</span></div><div className="progress-track"><i style={{width:(completed/tasks.length*100)+"%"}}/></div><div className="reminder-list">{tasks.map(t=><label className={checked.includes(t.id)?"reminder-item done":"reminder-item"} key={t.id}><input type="checkbox" checked={checked.includes(t.id)} onChange={()=>toggleTask(t.id)}/><span className="fake-check">{checked.includes(t.id)&&<Check size={13}/>}</span><span className="reminder-copy"><b>{t.title}</b><small>{t.detail}</small></span><time>{t.due}</time></label>)}</div><Notice>This is a local demo checklist. The real reminder engine will use your assigned shift, rest days, timezone, and approved schedule changes.</Notice></section>}
        <footer><span>Team Lead AI <i>·</i> Understand performance. Empower people.</span><span>Created with care by <b>Holden</b> ✦</span></footer>
      </div>
    </main>
  </div>;
}
export default App;
