import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ReportCard from "../components/ReportCard";
import { projects, reports } from "../data";
export default function ProjectDetail() {
  const { slug } = useParams(); const project = projects.find(p=>p.slug===slug);
  if (!project) return <div className="empty-state"><h1>Project not found.</h1><Link to="/projects">Back to projects</Link></div>;
  const related = reports.filter(r=>r.project===project.name);
  return <div className="inner-page"><Link to="/projects" className="back-link"><ArrowLeft size={15}/> ALL PROJECTS</Link><div className={`project-hero ${project.accent}`}><span className="eyebrow">{project.label}</span><h1>{project.name}<i>.</i></h1><p>{project.description}</p><span className="status-dot">{project.status}</span><div className="tag-row">{project.stack.map(t=><span key={t}>{t}</span>)}</div></div><div className="detail-columns"><section><SectionTitle title="Overview" eyebrow="THE BRIEF"/><p className="long-copy">{project.overview}</p><SectionTitle title="Current Focus" eyebrow="IN PROGRESS"/><ul className="focus-list">{project.focus.map(f=><li key={f}>{f}</li>)}</ul></section><aside className="detail-aside"><span className="eyebrow">PROJECT FILE</span><b>{project.slug.toUpperCase()}</b><span>DOCUMENTATION</span><b>{related.length} REPORTS</b></aside></div><SectionTitle title="Related Engineering Notes" eyebrow="CONNECTED REPORTS"/>{related.length ? <div className="report-grid">{related.map(r=><ReportCard key={r.slug} report={r}/>)}</div> : <p className="muted">No reports linked yet.</p>}</div>;
}