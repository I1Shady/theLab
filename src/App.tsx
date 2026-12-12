import {Route,Routes} from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Notes from "./pages/Notes";
import ReportDetail from "./pages/ReportDetail";
import Journal from "./pages/Journal";
import About from "./pages/About";
function NotFound(){return <div className="empty-state"><h1>404 / Lost in the Lab.</h1><a href="/">Return home ↗</a></div>}
export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="projects" element={<Projects/>}/><Route path="projects/:slug" element={<ProjectDetail/>}/><Route path="notes" element={<Notes/>}/><Route path="notes/:slug" element={<ReportDetail/>}/><Route path="journal" element={<Journal/>}/><Route path="about" element={<About/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>}