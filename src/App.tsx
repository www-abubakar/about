import { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Code2, Github, Globe2, Mail, Menu,
  MessageCircle, Moon, Sun, X, Braces, Layers3, Smartphone,
  Workflow, Sparkles, Send
} from "lucide-react";
import { projects } from "./projects";

const skills = [
  { name: "HTML5", level: "Comfortable", group: "Core" },
  { name: "CSS3", level: "Comfortable", group: "Core" },
  { name: "JavaScript", level: "Comfortable", group: "Core" },
  { name: "React", level: "Intermediate", group: "Frontend" },
  { name: "TypeScript", level: "Intermediate", group: "Frontend" },
  { name: "API Integration", level: "Independent", group: "Tools" },
];

const services = [
  { icon: Smartphone, title: "Responsive websites", text: "Websites that feel clear, polished and easy to use on phones, tablets and desktops." },
  { icon: Layers3, title: "Frontend development", text: "Interactive interfaces built with React, JavaScript and TypeScript." },
  { icon: Workflow, title: "API integration", text: "Connecting frontend experiences to APIs and displaying data in a useful way." },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={light ? "site light" : "site"}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A.</span><span>ABUBAKAR<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {["About", "Skills", "Services", "Projects", "Contact"].map((item) =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-button" aria-label="Toggle color theme" onClick={() => setLight(!light)}>{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
          <a className="button button-small header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
          <button className="icon-button menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR FREELANCE PROJECTS</div>
            <p className="hero-kicker">HELLO, I'M ABUBAKAR SHAik</p>
            <h1>Building digital<br/><span className="gradient-text">experiences</span><br/>that feel right.</h1>
            <p className="hero-description">I'm a <strong>Frontend Developer & Freelancer</strong> creating modern, responsive and user-friendly web experiences.</p>
            <div className="hero-actions">
              <a className="button" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#contact">Get in touch <ArrowDown size={16}/></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/www-abubakar" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18}/></a>
              <a href="mailto:your.email@example.com" aria-label="Email"><Mail size={18}/></a>
              <span className="social-line"/>
              <span>Based in India · Working worldwide</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer illustration">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="code-card">
              <div className="code-top"><span/><span/><span/><small>developer.tsx</small></div>
              <div className="code-content">
                <p><span className="code-purple">const</span> developer = {"{"}</p>
                <p className="indent"><span className="code-blue">name</span>: <span className="code-green">"Abubakar"</span>,</p>
                <p className="indent"><span className="code-blue">role</span>: <span className="code-green">"Frontend Dev"</span>,</p>
                <p className="indent"><span className="code-blue">focus</span>: [</p>
                <p className="indent2"><span className="code-green">"React"</span>, <span className="code-green">"UI"</span>,</p>
                <p className="indent2"><span className="code-green">"Web experiences"</span></p>
                <p className="indent">],</p><p>{"};"}</p>
                <div className="code-cursor"/>
              </div>
            </div>
            <div className="floating-chip chip-react"><Braces size={17}/> React</div>
            <div className="floating-chip chip-ts">TS <span>TypeScript</span></div>
            <div className="hero-orb"><Code2 size={38}/></div>
            <div className="art-caption">DESIGN MINDFUL <span>·</span> CODE FOCUSED</div>
          </div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip"><div className="strip-inner"><span>THOUGHTFUL DESIGN</span><i>✳</i><span>CLEAN CODE</span><i>✳</i><span>RESPONSIVE BY DEFAULT</span><i>✳</i><span>CONTINUOUS LEARNING</span></div></section>

        <section className="section section-wrap" id="about">
          <div className="section-heading"><p className="eyebrow">01 / ABOUT ME</p><h2>Curious mind.<br/><span className="muted-heading">Frontend focus.</span></h2></div>
          <div className="about-grid">
            <div className="about-lead"><p className="large-copy">I turn ideas into useful, accessible and engaging web experiences.</p><p className="body-copy">I'm Abubakar Shaik, a frontend developer who enjoys building for the web. I work with HTML, CSS and JavaScript, and build with React and TypeScript. I can also integrate APIs independently to bring real data and functionality into an interface.</p><p className="body-copy">I care about responsive layouts, clear interactions and details that make a website feel complete. I'm open to freelance work, job opportunities and collaborations.</p><a className="inline-link" href="#contact">Let's build something <ArrowUpRight size={16}/></a></div>
            <div className="about-stats"><div className="stat-card"><span className="stat-icon"><Code2/></span><strong>Frontend</strong><span>Development</span></div><div className="stat-card"><span className="stat-icon"><Globe2/></span><strong>API</strong><span>Integration</span></div><div className="stat-card"><span className="stat-icon"><Smartphone/></span><strong>Mobile-first</strong><span>Responsive UI</span></div><div className="stat-card"><span className="stat-icon"><Sparkles/></span><strong>Always</strong><span>Learning & improving</span></div></div>
          </div>
        </section>

        <section className="section section-wrap" id="skills">
          <div className="section-heading"><p className="eyebrow">02 / TOOLKIT</p><h2>Tools I use to<br/><span className="muted-heading">make things work.</span></h2></div>
          <div className="skills-grid">{skills.map((skill, index) => <div className="skill-card" key={skill.name}><div className="skill-number">0{index + 1}</div><div><h3>{skill.name}</h3><p>{skill.group}</p></div><span className="skill-level">{skill.level}</span></div>)}</div>
          <p className="small-note">Skill labels describe my current working level, not a certification or years-of-experience claim.</p>
        </section>

        <section className="section section-wrap" id="services">
          <div className="section-heading"><p className="eyebrow">03 / WHAT I DO</p><h2>How I can<br/><span className="muted-heading">help you.</span></h2></div>
          <div className="services-grid">{services.map(({icon: Icon, title, text}, i) => <article className="service-card" key={title}><div className="service-top"><span className="service-icon"><Icon size={22}/></span><span className="service-index">0{i+1}</span></div><h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`Ask about ${title}`}><ArrowUpRight size={18}/></a></article>)}</div>
        </section>

        <section className="section section-wrap" id="projects">
          <div className="projects-heading"><div className="section-heading"><p className="eyebrow">04 / SELECTED WORK</p><h2>Things I've<br/><span className="muted-heading">put together.</span></h2></div><p className="projects-intro">A selection of projects I have built, with live demos and source code. Feature labels describe what each project currently does.</p></div>
          <div className="projects-grid">{projects.map((project, i) => <article className="project-card" key={project.name}>
            <div className={`project-visual visual-${i+1}`}><div className="visual-window"><div className="window-bar"><i/><i/><i/></div><div className="window-body"><div className="window-sidebar"/><div className="window-main"><span/><span/><span/><div className="window-blocks"><i/><i/><i/></div></div></div></div><span className="project-count">0{i+1}</span></div>
            <div className="project-info"><div><p className="project-category">{project.category}</p><h3>{project.name}</h3></div><p className="project-description">{project.description}</p><div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.demo !== "#" ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a> : <span className="pending-link">Add live demo link</span>}{project.source !== "#" ? <a href={project.source} target="_blank" rel="noreferrer">Source code <Github size={15}/></a> : <span className="pending-link">Add GitHub link</span>}</div></div>
          </article>)}</div>
          <div className="github-callout"><div><Github size={24}/><div><strong>Explore my GitHub</strong><p>Explore my repositories and experiments.</p></div></div><a href="https://github.com/www-abubakar" target="_blank" rel="noreferrer" className="button button-outline">Visit GitHub <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="section section-wrap contact-section" id="contact">
          <div className="contact-panel"><div className="contact-glow"/><p className="eyebrow">05 / LET'S CONNECT</p><h2>Have a project<br/>in <span className="gradient-text">mind?</span></h2><p className="contact-copy">Have an idea, a role in mind, or just want to say hello? I'd be happy to hear from you.</p><div className="contact-actions"><a className="button" href="mailto:your.email@example.com">Send me an email <Send size={16}/></a><a className="button button-outline" href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a></div><div className="contact-foot"><span><span className="status-dot"/> Open to opportunities</span><span>India · Available remotely</span></div></div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>ABUBAKAR<span className="brand-dot">.</span></span></a><p>Designed with care. Built for the web.</p><span>© {new Date().getFullYear()} Abubakar Shaik</span></footer>
    </div>
  );
}

export default App;