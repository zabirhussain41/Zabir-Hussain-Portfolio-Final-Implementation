import { motion } from "framer-motion";
import {
  ArrowUpRight,
  AtSign,
  BriefcaseBusiness,
  Camera,
  Code2,
  Mail,
  MapPin,
  Phone
} from "lucide-react";
import BackgroundCanvas from "./components/BackgroundCanvas.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Navigation from "./components/Navigation.jsx";
import AIAssistant from "./components/AIAssistant.jsx";
import "./App.css";

const expertise = [
  { number: "01", title: "Backend Systems", text: "Reliable application logic, service layers and production-minded backend structures using Java and Spring Boot." },
  { number: "02", title: "REST APIs", text: "Clean API endpoints, validation, authentication flows and predictable response patterns for frontend and product teams." },
  { number: "03", title: "Security", text: "Spring Security, JWT authentication, protected routes and role-based access for safer backend applications." },
  { number: "04", title: "Databases", text: "MySQL, Hibernate and JPA for relational modelling, data persistence and backend performance improvement." },
  { number: "05", title: "Containers", text: "Docker and Docker Compose setups that make local development cleaner and deployment preparation easier." },
  { number: "06", title: "Delivery", text: "Git, GitHub, Maven and deployment-ready project structure for clean collaboration and maintainable releases." }
];

const projects = [
  {
    number: "01",
    title: "E-Commerce Backend",
    type: "Spring Boot REST API",
    text: "A REST API backend for an online shopping system with user registration, JWT authentication, product categories, shopping cart management, order placement and order tracking.",
    stack: ["Java 17", "Spring Boot 3", "Spring Security", "JPA", "MySQL", "JWT"],
    link: "https://github.com/zabirhussain41/ecommerce-backend"
  },
  {
    number: "02",
    title: "Smart Contact Management",
    type: "Java Web Application",
    text: "A Java-based contact management application demonstrating backend development with Spring architecture and a modern responsive frontend setup.",
    stack: ["Java", "Spring Boot", "Maven", "JavaScript", "Tailwind CSS"],
    link: "https://github.com/zabirhussain41/smart_contact_management-"
  },
  {
    number: "03",
    title: "Blog Page",
    type: "Spring Boot + Docker",
    text: "A Spring Boot blog application with a containerized development setup using Docker and Docker Compose.",
    stack: ["Java", "Spring Boot", "Maven", "Docker", "Docker Compose"],
    link: "https://github.com/zabirhussain41/blog_page"
  },
  {
    number: "04",
    title: "Peter Duss",
    type: "Luxury Fashion Website",
    text: "A luxury fashion website focused on refined presentation, responsive layout and smooth digital experience.",
    stack: ["React", "Responsive UI", "Motion", "Luxury Fashion"],
    link: "https://peter-duss.vercel.app/"
  }
];

const stack = [
  "Java 17", "Spring Boot", "REST APIs", "Microservices", "MySQL", "Hibernate",
  "JPA", "Spring Security", "JWT", "Maven", "Docker", "Docker Compose",
  "Git", "GitHub", "Azure / DevOps", "JavaScript", "Tailwind CSS"
];

// lucide-react intentionally has no brand-logo icons. Use supported general icons instead.
const socials = [
  { label: "GitHub", href: "https://github.com/zabirhussain41", icon: Code2 },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zabir-hussain/", icon: BriefcaseBusiness },
  { label: "Instagram", href: "https://www.instagram.com/zabirh41_", icon: Camera },
  { label: "X", href: "https://x.com/Zabir41", icon: AtSign }
];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionIntro({ kicker, title, light = false }) {
  return (
    <Reveal className={`section-intro ${light ? "light" : ""}`}>
      <p>{kicker}</p>
      <h2>{title}</h2>
    </Reveal>
  );
}

export default function App() {
  return (
    <>
      <ScrollProgress />
      <BackgroundCanvas />
      <Navigation />
      <AIAssistant />

      <main id="top" className="site">
        <section className="hero section-dark">
          <div className="hero-inner">
            <Reveal className="hero-kicker">
              <span>Available for backend engineering roles</span>
              <span>Mumbai · India</span>
            </Reveal>
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              Systems speak louder than words.
            </motion.h1>
            <Reveal className="hero-bottom" delay={0.15}>
              <p>
                I’m Zabir Hussain, a Java Backend Developer building reliable,
                scalable and secure backend systems using Java, Spring Boot,
                REST APIs and modern backend technologies.
              </p>
              <div className="hero-actions">
                <a href="#work" className="button primary">View work <ArrowUpRight size={16} /></a>
                <a href="#contact" className="button">Contact me <ArrowUpRight size={16} /></a>
              </div>
            </Reveal>
          </div>
          <div className="hero-marquee" aria-hidden="true">
            <div>
              {["Java Backend Developer", "Spring Boot", "REST APIs", "Secure Systems", "Clean Code", "Scalable Architecture", "Java Backend Developer", "Spring Boot", "REST APIs", "Secure Systems"].map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section section-paper">
          <SectionIntro light kicker="01 / About" title="Backend development with structure, security and scale." />
          <div className="about-layout">
            <Reveal className="about-large">I focus on building backend applications that are reliable, readable and ready to grow.</Reveal>
            <Reveal className="about-copy" delay={0.1}>
              <p>I enjoy understanding how software works behind the scenes: HTTP requests, APIs, business logic, databases, authentication, caching, containers and deployment.</p>
              <p>My work is centred on clean, maintainable and secure code. I build with the Java ecosystem, especially Spring Boot, REST APIs, database design and backend application architecture.</p>
              <div className="about-meta">
                {["Java", "Spring Boot", "REST APIs", "MySQL", "Security"].map((item) => <span key={item}>{item}</span>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="expertise" className="section section-dark expertise-section">
          <SectionIntro kicker="02 / Core expertise" title="The backend layers that make products work." />
          <div className="expertise-grid">
            {expertise.map((item, index) => (
              <Reveal className="expertise-card" key={item.title} delay={index * 0.04}>
                <div className="expertise-top"><span>{item.number}</span><span className="expertise-interact">Explore</span></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" className="section section-paper">
          <SectionIntro light kicker="03 / Selected work" title="Projects built with practical purpose." />
          <div className="project-list">
            {projects.map((project, index) => (
              <Reveal className="project-row" key={project.title} delay={index * 0.05}>
                <a href={project.link} target="_blank" rel="noreferrer">
                  <span className="project-number">{project.number}</span>
                  <div><p>{project.type}</p><h3>{project.title}</h3></div>
                  <div className="project-detail">
                    <p>{project.text}</p>
                    <div>{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  <ArrowUpRight className="project-icon" size={34} />
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="stack" className="section section-dark stack-section">
          <SectionIntro kicker="04 / Technical stack" title="Tools I use to build secure backend systems." />
          <Reveal className="stack-grid">
            {stack.map((item, index) => <span key={item}><small>{String(index + 1).padStart(2, "0")}</small>{item}</span>)}
          </Reveal>
        </section>

        <section className="section section-paper method-section">
          <SectionIntro light kicker="05 / How I build" title="Understand the system. Design the backend. Write secure code." />
          <div className="method-grid">
            <Reveal className="method-card"><span>01</span><h3>Understand</h3><p>I first understand the application flow, data, users and the actual backend problem that needs to be solved.</p></Reveal>
            <Reveal className="method-card" delay={0.08}><span>02</span><h3>Structure</h3><p>I design APIs, database models and service layers with a clean separation of responsibilities.</p></Reveal>
            <Reveal className="method-card" delay={0.16}><span>03</span><h3>Secure</h3><p>I implement authentication, authorization and validation with maintainable backend security patterns.</p></Reveal>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <Reveal className="contact-content">
            <p>06 / Contact</p>
            <h2>Let’s build something great together.</h2>
            <span>I’m currently open to software development opportunities, backend engineering roles and interesting projects.</span>
          </Reveal>
          <Reveal className="contact-links" delay={0.1}>
            <a href="mailto:zabirh41@gmail.com"><Mail size={18} />zabirh41@gmail.com<ArrowUpRight size={18} /></a>
            <a href="tel:+917903786321"><Phone size={18} />+91 7903786321<ArrowUpRight size={18} /></a>
            <a href="https://wa.me/917903786321" target="_blank" rel="noreferrer"><Phone size={18} />WhatsApp me<ArrowUpRight size={18} /></a>
            <a href="https://github.com/zabirhussain41" target="_blank" rel="noreferrer"><Code2 size={18} />GitHub<ArrowUpRight size={18} /></a>
            <a href="https://www.linkedin.com/in/zabir-hussain/" target="_blank" rel="noreferrer"><BriefcaseBusiness size={18} />LinkedIn<ArrowUpRight size={18} /></a>
            <span><MapPin size={18} />Mumbai, India</span>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div><strong>Zabir Hussain</strong><span>Java Backend Developer</span></div>
        <div className="footer-socials">
          {socials.map(({ label, href, icon: Icon }) => (
            <a href={href} target="_blank" rel="noreferrer" key={label} aria-label={label}><Icon size={18} /></a>
          ))}
        </div>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
