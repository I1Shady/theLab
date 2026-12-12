import { NavLink, Link, Outlet } from "react-router-dom";
import { Activity, BookOpen, Code2, Github, Home, Mail, Menu, Moon, Search, Sun, Terminal, X } from "lucide-react";
import { useState } from "react";

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const nav = [
    { to: "/", label: "Home", icon: Home, end: true },
    { to: "/projects", label: "Projects", icon: Code2 },
    { to: "/notes", label: "Engineering Notes", icon: BookOpen },
    { to: "/journal", label: "Dev Journal", icon: Activity },
    { to: "/about", label: "About Me", icon: Terminal }
  ];
  return <div className={light ? "app-shell light" : "app-shell"}>
    <aside className={menuOpen ? "sidebar open" : "sidebar"}>
      <Link to="/" className="brand" onClick={() => setMenuOpen(false)}><span className="brand-mark">TL</span><span className="brand-name">THE <b>LAB</b><small>ENGINEERING JOURNAL</small></span></Link>
      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav">{nav.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)}><Icon size={17}/><span>{label}</span></NavLink>)}</nav>
      <div className="side-quote"><span>“</span>Build.<br/>Break.<br/>Understand.<br/><em>Improve.</em></div>
      <div className="side-bottom"><a href="https://github.com/I1Shady" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="mailto:hello@thelab.dev" aria-label="Email"><Mail size={17}/></a><span>INDEPENDENTLY BUILT · 2026</span></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button><div className="breadcrumb"><span>THE LAB</span><i>/</i> ENGINEERING JOURNAL</div><div className="top-actions"><Link to="/notes" className="search-link"><Search size={16}/> <span>Explore notes</span></Link><button className="icon-button" onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={17}/> : <Sun size={17}/>}</button><div className="avatar">YA</div><span className="user-name">Younes Azadi</span></div></header>
      <div className="page-content"><Outlet/></div>
      <footer className="footer"><span>THE LAB © 2026</span><span>BUILT TO DOCUMENT THE PROCESS, NOT JUST THE RESULT.</span><a href="https://github.com/I1Shady/theLab" target="_blank" rel="noreferrer">SOURCE ↗</a></footer>
    </main>
  </div>;
}