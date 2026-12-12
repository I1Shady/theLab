import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Report } from "../types";
export default function ReportCard({ report, compact = false }: { report: Report; compact?: boolean }) {
  return <Link to={`/notes/${report.slug}`} className={compact ? "report-card compact" : "report-card"}>
    <div className="card-art"><span className="art-code">{report.category === "Bug Report" ? "!!" : report.category === "Optimization" ? "{ }" : "</>"}</span><span className="category-pill">{report.category}</span></div>
    <div className="report-body"><div className="card-meta"><span>{report.project}</span><span>{report.date}</span></div><h3>{report.title}</h3><p>{report.excerpt}</p><div className="card-bottom"><span><Clock3 size={13}/> {report.readTime} read</span><span className="read-arrow"><ArrowUpRight size={17}/></span></div></div>
  </Link>;
}