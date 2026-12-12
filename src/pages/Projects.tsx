import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data";
export default function Projects() { return <div className="inner-page"><div className="page-heading"><span className="eyebrow">THE WORKBENCH / 001</span><h1>Selected <em>Projects.</em></h1><p>Things being built, broken, tested and improved.</p></div><SectionTitle title="Project Index" eyebrow={`${projects.length} ACTIVE FILES`}/><div className="project-grid">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div>; }