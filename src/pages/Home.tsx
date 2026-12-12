import { ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ReportCard from "../components/ReportCard";
import ProjectCard from "../components/ProjectCard";
import { activity, projects, reports } from "../data";

export default function Home() {
  return <div className="home-page">
    <section className="hero-panel">
      <div className="hero-grain"/>
      <div className="hero-copy">
        <span className="eyebrow">A PERSONAL ENGINEERING JOURNAL <b>— VOL. 01</b></span>
        <h1>THE<br/><em>LAB.</em></h1>
        <h2>Developer's Journal</h2>
        <p>A place to document the journey —<br/>from <b>ideas</b> to real solutions.</p>
        <Link className="primary-button" to="/notes">Explore the Lab <ArrowRight size={16}/></Link>
      </div>
      <div className="hero-figure" aria-label="8 Mile film still featuring Eminem">
        <div className="figure-halo"/>
        <img className="hero-film-still" src="/images/Cyberpunk%20Eminem%20Hacker%20Wallpaper.png" alt="Cyberpunk Eminem hacker wallpaper" />
        <div className="figure-caption">NO SHORTCUTS.<br/>JUST THE PROCESS.</div>
        <div className="figure-coordinate">DETROIT / MI<br/>42°19' N — 83°02' W</div>
      </div>
      <div className="hero-stamp">EST.<br/><b>2026</b><br/>DETROIT<br/>MINDSET</div>
      <div className="hero-foot"><span>01 — BUILD</span><span>02 — BREAK</span><span>03 — UNDERSTAND</span><span>04 — IMPROVE</span></div>
    </section>
    <section className="section-block">
      <SectionTitle eyebrow="THE LATEST WORK" title="Featured Reports" action={<Link className="text-link" to="/notes">ALL REPORTS <ArrowUpRight size={15}/></Link>}/>
      <div className="report-grid">{reports.filter(r=>r.featured).map(r=><ReportCard key={r.slug} report={r}/>)}</div>
    </section>
    <section className="section-block">
      <SectionTitle eyebrow="BUILT, TESTED, REBUILT" title="Selected Projects" action={<Link className="text-link" to="/projects">ALL PROJECTS <ArrowUpRight size={15}/></Link>}/>
      <div className="project-grid">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div>
    </section>
    <section className="lower-grid">
      <div><SectionTitle eyebrow="FIELD NOTES" title="Recent Activity"/><div className="activity-list">{activity.map((a,i)=><div className="activity-item" key={a.title}><span className="activity-marker">{String(i+1).padStart(2,"0")}</span><div><b>{a.title}</b><p>{a.detail}</p></div><small>{a.time}</small></div>)}</div></div>
      <div className="manifesto"><span className="eyebrow">THE LAB MANIFESTO</span><h2>Show the work.<br/><em>Explain the why.</em></h2><p>Not just polished outcomes. The bugs, wrong turns, decisions and small improvements that make the work better.</p><Link to="/about" className="text-link">MORE ABOUT THIS SPACE <MoveUpRight size={15}/></Link></div>
    </section>
  </div>;
}