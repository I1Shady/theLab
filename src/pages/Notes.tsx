import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ReportCard from "../components/ReportCard";
import { reports } from "../data";
const categories = ["All", "Bug Report", "Optimization", "Code Review", "Development Log", "Architecture"];
export default function Notes() {
  const [category,setCategory] = useState("All"); const [query,setQuery] = useState("");
  const filtered = useMemo(()=>reports.filter(r=>(category==="All"||r.category===category)&&(`${r.title} ${r.excerpt} ${r.tags.join(" ")} ${r.project}`).toLowerCase().includes(query.toLowerCase())),[category,query]);
  return <div className="inner-page"><div className="page-heading"><span className="eyebrow">THE KNOWLEDGE ARCHIVE / 002</span><h1>Engineering <em>Notes.</em></h1><p>Problems, decisions, fixes and lessons — documented while they're still fresh.</p></div><div className="filter-bar"><div className="filter-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search reports, tags, projects..."/></div><div className="filter-chips">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div></div><SectionTitle title={`All Reports / ${filtered.length}`} eyebrow="INDEXED ENTRIES"/>{filtered.length ? <div className="report-grid">{filtered.map(r=><ReportCard key={r.slug} report={r}/>)}</div> : <div className="empty-state"><h3>No matching reports.</h3><p>Try another keyword or category.</p></div>}</div>;
}