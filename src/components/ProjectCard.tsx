import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../types";
export default function ProjectCard({ project }: { project: Project }) {
  return <Link to={`/projects/${project.slug}`} className={`project-card ${project.accent}`}><div className="project-index">{project.label}</div><div className="project-symbol">{project.name.slice(0,1)}</div><div className="project-info"><span className="status-dot">{project.status}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.stack.slice(0,4).map(tag=><span key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="project-arrow"/></Link>;
}