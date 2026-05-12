"use client"
import React, { useState, useEffect, useRef } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { BsTwitterX } from "react-icons/bs";
import {
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiCanva,
  SiVercel,
} from "react-icons/si";

import { FaPhotoVideo } from "react-icons/fa";
import { DiVisualstudio } from "react-icons/di";
import { TbBrandAdobePhotoshop, TbBrandAdobePremier } from "react-icons/tb";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

const SKILLS = {
  Frontend: [
    { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
    { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
    { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
    { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
    { name: "React", icon: <FaReact />, color: "#61DAFB" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
  ],

  Backend: [
    { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
    { name: "Express.js", icon: <SiExpress />, color: "#ffffff" },
    { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  ],
  Editing: [
    {
      name: "Photoshop",
      icon: <TbBrandAdobePhotoshop />,
      color: "#31A8FF",
    },
    {
      name: "Premiere Pro",
      icon: <TbBrandAdobePremier />,
      color: "#9999FF",
    },
    {
      name: "After Effects",
      icon: <FaPhotoVideo />,
      color: "#CF96FD",
    },
    {
      name: "Canva",
      icon: <SiCanva />,
      color: "#00C4CC",
    },
  ],

  Tools: [
    { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
    { name: "GitHub", icon: <FaGithub />, color: "#ffffff" },
    {
      name: "VS Code",
      icon: <DiVisualstudio />,
      color: "#007ACC",
    },
    { name: "Figma", icon: <FaFigma />, color: "#F24E1E" },
  ],
};

const PROJECTS = [
  {
    title: "E-Commerce Site",
    desc: "A full-stack e-commerce platform built with Next.js, Stripe payments & real-time inventory.",
    tags: ["Next.js", "Tailwind CSS", "Stripe"],
    color: "#6C63FF",
    emoji: "🛍️",
  },
  {
    title: "Web Desgin",
    desc: "A productivity app to manage tasks with team collaboration, drag & drop, and notifications.",
    tags: ["React", "Node.js", "MongoDB"],
    color: "#00D9FF",
    emoji: "✅",
  },
  {
    title: "Portfolio",
    desc: "A modern portfolio website built with Next.js, Framer Motion & beautiful animations.",
    tags: ["Next.js", "Framer Motion", "Tailwind"],
    color: "#FF6B6B",
    emoji: "🎨",
  },
];

const EXPERIENCE = [
  {
    role: "Full Stack Web Developer & Digital Creator",
    // company: "Freelance",
    period: "2023 – Present",
    desc: "Building modern web applications for clients using Next.js, React, Node.js and MongoDB.",
    color: "#6C63FF",
  },
  {
    role: "Creative Video & Graphic Editor",
    // company: "Freelance",
    period: "2022 – Present",
    desc: "Worked on social media content creation, cinematic video editing, motion graphics, thumbnails, branding materials, and promotional designs using modern editing tools and creative workflows.",
    color: "#00D9FF",
  },
  {
    role: "Digital Marketing & Branding",
    // company: "StartupXYZ",
    period: "2024 – Present",
    desc: "Helping businesses grow online through social media marketing, SEO optimization, content strategy, branding, and audience engagement with performance-focused marketing techniques.",
    color: "#FF6B6B",
  },
];

const STATS = [
  { value: "4+", label: "Years Experience" },
  { value: "15+", label: "Projects Completed" },
  { value: "10+", label: "Happy Clients" },
  { value: "5★", label: "Average Rating" },
];

function FloatingParticle({ style }) {
  return (
    <div
      style={{
        position: "absolute",
        width: style.size,
        height: style.size,
        borderRadius: "50%",
        background: style.color,
        opacity: style.opacity,
        top: style.top,
        left: style.left,
        animation: `float ${style.duration}s ease-in-out ${style.delay}s infinite alternate`,
        pointerEvents: "none",
      }}
    />
  );
}

function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? "rgba(108,99,255,0.18)"
          : "rgba(255,255,255,0.04)",
        border: `1.5px solid ${hovered ? skill.color : "rgba(255,255,255,0.08)"}`,
        borderRadius: 16,
        padding: "18px 12px",
        textAlign: "center",
        cursor: "default",
        transition: "all 0.3s cubic-bezier(.34,1.56,.64,1)",
        transform: hovered ? "translateY(-8px) scale(1.06)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 0 24px ${skill.color}44` : "none",
        animation: `fadeSlideUp 0.5s ease ${index * 0.07}s both`,
      }}
    >
      <div
        style={{
          marginBottom: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {React.cloneElement(skill.icon, {
          size: 38,
          color: skill.color,
        })}
      </div>
      {/* <div style={{ fontSize: 32, marginBottom: 8 }}>{skill.icon}</div> */}
      <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{skill.name}</div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1.5px solid rgba(255,255,255,0.09)",
        borderRadius: 20,
        padding: 28,
        transition: "all 0.35s cubic-bezier(.34,1.56,.64,1)",
        transform: hovered ? "translateY(-10px) rotateX(3deg)" : "translateY(0) rotateX(0)",
        boxShadow: hovered ? `0 20px 60px ${project.color}33` : "0 4px 20px rgba(0,0,0,0.3)",
        borderTop: hovered ? `2px solid ${project.color}` : "2px solid transparent",
        animation: `fadeSlideUp 0.6s ease ${index * 0.12}s both`,
        cursor: "default",
        perspective: 1000,
      }}
    >
      <div style={{ fontSize: 42, marginBottom: 14 }}>{project.emoji}</div>
      <div
        style={{
          background: `linear-gradient(135deg, ${project.color}33, transparent)`,
          borderRadius: 10,
          height: 120,
          marginBottom: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 48,
          border: `1px solid ${project.color}33`,
        }}
      >
        <span style={{ opacity: 0.6 }}>🖥️</span>
      </div>
      <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
        {project.title}
      </h3>
      <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>
        {project.desc}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {project.tags.map((t) => (
          <span
            key={t}
            style={{
              background: "rgba(108,99,255,0.18)",
              color: "#a78bfa",
              fontSize: 12,
              padding: "4px 12px",
              borderRadius: 999,
              border: "1px solid rgba(167,139,250,0.3)",
            }}
          >
            {t}
          </span>
        ))}
      </div>
      <a
        href="#"
        style={{
          color: project.color,
          fontSize: 13,
          fontWeight: 600,
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        Live Demo →
      </a>
    </div>
  );
}

export default function DevFolio() {
  const [activeSection, setActiveSection] = useState("Home");
  const [activeSkillTab, setActiveSkillTab] = useState("Frontend");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [typedText, setTypedText] = useState("");
  const heroRef = useRef(null);

  const roles = ["Full Stack Developer", "Graphic & Video Editor", "MERN Stack Dev", "Next.js Expert", "Digital Marketing"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 45 : 90;
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTypedText(current.substring(0, charIndex + 1));
        setCharIndex((c) => c + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setTypedText(current.substring(0, charIndex - 1));
        setCharIndex((c) => c - 1);
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setRoleIndex((r) => (r + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const particles = Array.from({ length: 18 }, (_, i) => ({
    size: `${Math.random() * 10 + 4}px`,
    color: i % 3 === 0 ? "#6C63FF" : i % 3 === 1 ? "#00D9FF" : "#a78bfa",
    opacity: Math.random() * 0.4 + 0.1,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 3,
  }));

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #080B1A; font-family: 'Inter', sans-serif; color: #fff; scroll-behavior: smooth; overflow-x: hidden; }
    
    @keyframes float {
      from { transform: translateY(0px) rotate(0deg); }
      to { transform: translateY(-20px) rotate(8deg); }
    }
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse3d {
      0%,100% { box-shadow: 0 0 0 0 rgba(108,99,255,0.4); }
      50% { box-shadow: 0 0 0 20px rgba(108,99,255,0); }
    }
    @keyframes spin3d {
      from { transform: rotate3d(0,1,0,0deg); }
      to { transform: rotate3d(0,1,0,360deg); }
    }
    @keyframes blink {
      0%,100% { opacity: 1; } 50% { opacity: 0; }
    }
    @keyframes orbitX {
      from { transform: rotate(0deg) translateX(170px) rotate(0deg); }
      to { transform: rotate(360deg) translateX(250px) rotate(-360deg); }
    }
    @keyframes orbitY {
      from { transform: rotate(0deg) translateY(160px)) rotate(0deg); }
      to { transform: rotate(-360deg) translateY(210px) rotate(360deg); }
    }
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes heroEntrance {
      from { opacity:0; transform: translateY(40px) scale(0.97); }
      to { opacity:1; transform: translateY(0) scale(1); }
    }
    @keyframes glowPulse {
      0%,100% { opacity:0.4; transform: scale(1); }
      50% { opacity:0.8; transform: scale(1.08); }
    }
    @keyframes slideInLeft {
      from { opacity:0; transform: translateX(-40px); }
      to { opacity:1; transform: translateX(0); }
    }
    @keyframes slideInRight {
      from { opacity:0; transform: translateX(40px); }
      to { opacity:1; transform: translateX(0); }
    }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #080B1A; }
    ::-webkit-scrollbar-thumb { background: #6C63FF; border-radius: 999px; }
    .nav-link:hover { color: #a78bfa !important; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(108,99,255,0.5) !important; }
    .social-icon:hover { color: #a78bfa !important; transform: translateY(-3px) scale(1.15); }
    .tab-btn:hover { background: rgba(108,99,255,0.12) !important; }
    section { padding: 80px 0; }
    .section-inner { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    .grid-skills { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 14px; }
    .grid-projects { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    // @media (max-width: 768px) {
    //   .hero-inner { flex-direction: column !important; text-align: center; }
    //   .hero-text { align-items: center !important; }
    //   .about-inner { flex-direction: column !important; }
    //   .contact-inner { flex-direction: column !important; }
    //   .stats-grid { grid-template-columns: repeat(2, 1fr); }
    //   .grid-projects { grid-template-columns: 1fr; }
    //   .nav-links-desktop { display: none !important; }
    //   .mobile-menu-btn { display: block !important; }
    //   h1 { font-size: 40px !important; }
    //   .hero-visual { display: none !important; }
    // }
    @media (max-width: 992px) {
  .hero-inner {
    flex-direction: column-reverse;
    text-align: center;
    gap: 60px !important;
  }

  .hero-text {
    align-items: center !important;
  }

  .hero-buttons {
    justify-content: center;
  }

  .hero-visual {
    max-width: 320px !important;
  }
}

@media (max-width: 768px) {
  .hero-inner {
    gap: 40px !important;
  }

  .hero-visual {
    max-width: 260px !important;
  }

  .hero-text p {
    text-align: center;
  }

  .social-icon {
    width: 38px !important;
    height: 38px !important;
    font-size: 16px !important;
  }
}

@media (max-width: 480px) {
  .hero-visual {
    max-width: 220px !important;
  }

  .hero-buttons a,
  .hero-buttons button {
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 769px) {
  .mobile-menu-btn {
    display: none !important;
  }
}
    // @media (min-width: 769px) {
    //   .mobile-menu-btn { display: none !important; }
    // }
  `;

  const sectionLabelStyle = {
    color: "#6C63FF",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 4,
    textTransform: "uppercase",
    marginBottom: 12,
    display: "block",
  };

  const sectionTitleStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(28px, 4vw, 40px)",
    fontWeight: 800,
    color: "#fff",
    marginBottom: 48,
    lineHeight: 1.2,
  };

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      {/*<nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          background: scrolled ? "rgba(8,11,26,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            height: 68,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 20,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #6C63FF, #00D9FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {"</>"}
            </span>{" "}
            DevFolio.
          </div>

          <div
            className="nav-links-desktop"
            style={{ display: "flex", alignItems: "center", gap: 32 }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="nav-link"
                style={{
                  color:
                    activeSection === l ? "#a78bfa" : "rgba(255,255,255,0.7)",
                  fontSize: 14,
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onClick={() => setActiveSection(l)}
              >
                {l}
              </a>
            ))}
            <a
              href="https://wa.me/9166424023"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{
                background: "linear-gradient(135deg, #25D366, #128C7E)",
                color: "#fff",
                border: "none",
                borderRadius: 999,
                padding: "10px 24px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Let's Talk 👋
            </a>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 8,
              color: "#fff",
              padding: "8px 12px",
              cursor: "pointer",
              fontSize: 18,
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div
            style={{
              background: "rgba(8,11,26,0.98)",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              padding: "16px 24px 24px",
            }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 15,
                  padding: "12px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  textDecoration: "none",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </nav> */}

      {/* HERO */}
      <section
        id="home"
        ref={heroRef}
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(108,99,255,0.15) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 10% 80%, rgba(0,217,255,0.08) 0%, transparent 60%), #080B1A",
          paddingTop: 90,
          paddingBottom: 60,
        }}
      >
        {particles.map((p, i) => (
          <FloatingParticle key={i} style={p} />
        ))}

        {/* Grid lines bg */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            pointerEvents: "none",
          }}
        />

        <div className="section-inner" style={{ width: "100%" }}>
          <div
            className="hero-inner"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 48,
              animation: "heroEntrance 0.8s ease both",
              flexWrap: "wrap",
            }}
          >

            {/* Left */}
            <div
              className="hero-text"
              style={{
                flex: 1,
                minWidth: 280,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 20,
                zIndex: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(108,99,255,0.12)",
                  border: "1px solid rgba(108,99,255,0.3)",
                  borderRadius: 999,
                  padding: "6px 16px",
                  fontSize: 13,
                  color: "#a78bfa",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#4ade80",
                    animation: "pulse3d 2s infinite",
                    display: "inline-block",
                  }}
                />
                Available for hire
              </div>

              <div>
                <p
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 20,
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Hi, I'm
                </p>
                <h1
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "clamp(40px, 6vw, 72px)",
                    fontWeight: 800,
                    lineHeight: 1.05,
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      background: "linear-gradient(135deg, #6C63FF, #00D9FF, #a78bfa)",
                      backgroundSize: "200% 200%",
                      animation: "gradientShift 4s ease infinite",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    AKASH{" "}
                  </span>
                  PRAJAPAT
                </h1>
                <h2
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "clamp(22px, 3.5vw, 40px)",
                    fontWeight: 700,
                    color: "#fff",
                    minHeight: "1.2em",
                  }}
                >
                  {typedText}
                  <span
                    style={{
                      animation: "blink 0.8s ease infinite",
                      color: "#6C63FF",
                    }}
                  >
                    |
                  </span>
                </h2>
              </div>

              <p
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 16,
                  lineHeight: 1.7,
                  maxWidth: 460,
                }}
              >
                I build exceptional digital experiences that are fast, accessible,
                visually appealing and responsive.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 14,
                  flexWrap: "wrap",
                  width: "100%",
                }}
                className="hero-buttons"
              >
                <button
                  className="btn-primary"
                  style={{
                    background: "linear-gradient(135deg, #6C63FF, #4F46E5)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 12,
                    padding: "14px 28px",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 20px rgba(108,99,255,0.4)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  View My Work →
                </button>
                <a
                  href="/AKASHCV.pdf"
                  download
                  style={{
                    background: "transparent",
                    color: "#fff",
                    border: "1.5px solid rgba(255,255,255,0.2)",
                    borderRadius: 12,
                    padding: "14px 28px",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    textDecoration: "none",
                  }}
                >
                  Download CV ↓
                </a>
                <a
                  href="https://wa.me/9166424023"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{
                    background: "linear-gradient(135deg, #25D366, #128C7E)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 999,
                    padding: "10px 24px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  Let's Talk 👋
                </a>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
                  Follow me
                </span>

                {[
                  {
                    icon: <FaGithub />,
                    link: "https://github.com/akakash01",
                    color: "#ffffff",
                  },
                  {
                    icon: <FaLinkedinIn />,
                    link: "https://www.linkedin.com/authwall?trk=bf&trkInfo=AQFHhnQnxdC5fAAAAZ4cxUGwkkqm6VPQcoZ9xCB1HpZ6n-x5wh77aEU9jNCO5tlmtf5qCtLSuYUJmUlO3ARA5ZMjdOYXVKwy_F4NEKxhoFBz0AsAQQEjvmtbRytYF8-hQtNb9p4=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fakash-prajapat-46903b285%3Futm_source%3Dshare%26utm_campaign%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dandroid_app",
                    color: "#0A66C2",
                  },
                  {
                    icon: <BsTwitterX />,
                    link: "https://x.com/akashprajapat66",
                    color: "#ffffff",
                  },
                  {
                    icon: <FaInstagram />,
                    link: "https://www.instagram.com/akash.sh11?igsh=MTYwY3E0eHIxMDU5ZA==",
                    color: "#E1306C",
                  },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      width: 42,
                      height: 42,
                      color: item.color,
                      cursor: "pointer",
                      fontSize: 18,
                      transition: "all 0.3s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textDecoration: "none",
                      backdropFilter: "blur(10px)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform =
                        "translateY(-5px) scale(1.1)";
                      e.currentTarget.style.boxShadow =
                        `0 10px 25px ${item.color}55`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform =
                        "translateY(0) scale(1)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right - 3D Visual */}
            <div
              className="hero-visual"
              style={{
                flex: "0 0 auto",
                width: "100%",
                maxWidth: 380,
                aspectRatio: "1/1",
                position: "relative",
                margin: "0 auto",
              }}
            >
              {/* Glow */}
              <div
                style={{
                  position: "absolute",
                  width: 280,
                  height: 280,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(108,99,255,0.35) 0%, transparent 70%)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  animation: "glowPulse 3s ease-in-out infinite",
                  filter: "blur(20px)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, rgba(108,99,255,0.3), rgba(0,217,255,0.15))",
                  border: "2px solid rgba(108,99,255,0.4)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  zIndex: 5,
                  transition: "all 0.5s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translate(-50%,-50%) scale(1.08)";
                  e.currentTarget.style.boxShadow =
                    "0 0 60px rgba(108,99,255,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translate(-50%,-50%) scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <img
                  src="/akashIMG.jpeg"
                  alt="Profile"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "50%",
                    objectPosition: "center top",
                    transition: "transform 0.5s ease",
                  }}
                />
              </div>
              {/* Orbiting tech icons */}
              {[
                { icon: <FaReact />, anim: "orbitX", color: "#61DAFB", sz: 44 },
                { icon: <SiVercel />, anim: "orbitY", color: "#fff", sz: 38 },
                { icon: <SiCanva />, anim: "orbitY", color: "#fff", sz: 38 },
                { icon: <TbBrandAdobePhotoshop />, anim: "orbitX", color: "#F7DF1E", sz: 40, delay: "-3s" },
                { icon: <SiMongodb />, anim: "orbitY", color: "#339933", sz: 36, delay: "-2s" },
              ].map((orb, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    top: "50%",
                    overflow: "visible",
                    left: "50%",
                    width: orb.sz,
                    height: orb.sz,
                    marginTop: -orb.sz / 2,
                    marginLeft: -orb.sz / 2,
                    background: "rgba(255,255,255,0.08)",
                    border: `1.5px solid ${orb.color}44`,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    animation: `${orb.anim} ${6 + i * 1.5}s linear ${orb.delay || "0s"} infinite`,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {orb.icon}
                </div>
              ))}

              {/* Scroll indicator */}
              {/* <div
                style={{
                  position: "absolute",
                  bottom: -120,
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 12,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 38,
                    border: "1.5px solid rgba(255,255,255,0.2)",
                    borderRadius: 12,
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: 6,
                  }}
                >
                  <div
                    style={{
                      width: 4,
                      height: 8,
                      background: "#6C63FF",
                      borderRadius: 2,
                      animation: "float 1.5s ease infinite alternate",
                    }}
                  />
                </div>
                Scroll Down
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(0,217,255,0.06) 0%, transparent 70%), #080B1A",
        }}
      >
        <div className="section-inner">
          <span style={sectionLabelStyle}>ABOUT ME</span>
          <div
            className="about-inner"
            style={{ display: "flex", gap: 60, alignItems: "center" }}
          >
            <div style={{ flex: 1 }}>
              <h2 style={{ ...sectionTitleStyle, marginBottom: 20 }}>
                I'm a passionate developer who loves to{" "}
                <span style={{ color: "#6C63FF" }}>create and explore.</span>
              </h2>
              <p
                style={{
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.8,
                  marginBottom: 16,
                }}
              >
                I’m Akash Prajapat, a passionate Full Stack Web Developer, creative Editor, skilled Programmer, and Digital Marketing Enthusiast dedicated to building modern and impactful digital experiences. I specialize in creating responsive websites, interactive user interfaces, and performance-focused web applications using modern technologies like React, Next.js, JavaScript, and Node.js.

                Along with web development, I also work in video editing, graphic design, branding, and digital marketing, helping businesses and creators build a strong online presence through creative visuals and smart marketing strategies.

                I enjoy turning ideas into professional digital products that are visually engaging, user-friendly, and optimized for performance. My goal is to combine creativity with technology to deliver high-quality solutions that stand out in the modern digital world.
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.8,
                  marginBottom: 28,
                }}
              >
                I love solving problems, learning new technologies and building
                products that make a difference.
              </p>
              <button
                className="btn-primary"
                style={{
                  background: "linear-gradient(135deg, #6C63FF, #4F46E5)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 12,
                  padding: "13px 26px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 20px rgba(108,99,255,0.4)",
                }}
              >
                Know More About Me →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ background: "#080B1A" }}>
        <div className="section-inner">
          <span style={sectionLabelStyle}>MY SKILLS</span>
          <h2 style={sectionTitleStyle}>
            Technologies I{" "}
            <span style={{ color: "#6C63FF" }}>work with</span>
          </h2>

          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 40,
              flexWrap: "wrap",
            }}
          >
            {["All", "Frontend", "Backend", "Editing", "Tools"].map((tab) => (
              <button
                key={tab}
                className="tab-btn"
                onClick={() =>
                  setActiveSkillTab(tab === "All" ? "Frontend" : tab)
                }
                style={{
                  background:
                    activeSkillTab === tab ||
                      (tab === "All" && activeSkillTab === "Frontend")
                      ? "linear-gradient(135deg,#6C63FF,#4F46E5)"
                      : "rgba(255,255,255,0.05)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 999,
                  padding: "8px 20px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid-skills">
            {(SKILLS[activeSkillTab] || SKILLS.Frontend).map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 30% 60%, rgba(108,99,255,0.08) 0%, transparent 60%), #080B1A",
        }}
      >
        <div className="section-inner">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 8,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <span style={sectionLabelStyle}>FEATURED PROJECTS</span>
              <h2 style={{ ...sectionTitleStyle, marginBottom: 0 }}>
                Some of my{" "}
                <span style={{ color: "#6C63FF" }}>recent work</span>
              </h2>
            </div>
            <button
              style={{
                background: "transparent",
                border: "1.5px solid rgba(255,255,255,0.15)",
                color: "#fff",
                borderRadius: 10,
                padding: "10px 20px",
                fontSize: 14,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              View All Projects →
            </button>
          </div>

          <div className="grid-projects" style={{ marginTop: 40 }}>
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ background: "#080B1A" }}>
        <div className="section-inner">
          <span style={sectionLabelStyle}>EXPERIENCE & ACHIEVEMENTS</span>
          <h2 style={sectionTitleStyle}>
            My <span style={{ color: "#6C63FF" }}>Journey</span>
          </h2>

          {/* Stats */}
          <div className="stats-grid" style={{ marginBottom: 56 }}>
            {STATS.map((s, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(108,99,255,0.08)",
                  border: "1.5px solid rgba(108,99,255,0.2)",
                  borderRadius: 16,
                  padding: "28px 20px",
                  textAlign: "center",
                  animation: `fadeSlideUp 0.5s ease ${i * 0.1}s both`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 40,
                    fontWeight: 800,
                    background: "linear-gradient(135deg, #6C63FF, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    lineHeight: 1,
                    marginBottom: 8,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {EXPERIENCE.map((exp, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 24,
                  paddingBottom: 36,
                  position: "relative",
                  animation: `slideInLeft 0.6s ease ${i * 0.15}s both`,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: `${exp.color}22`,
                      border: `2px solid ${exp.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      flexShrink: 0,
                      boxShadow: `0 0 20px ${exp.color}44`,
                    }}
                  >
                    💼
                  </div>
                  {i < EXPERIENCE.length - 1 && (
                    <div
                      style={{
                        width: 2,
                        flex: 1,
                        background: `linear-gradient(${exp.color}, transparent)`,
                        marginTop: 8,
                        minHeight: 40,
                      }}
                    />
                  )}
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1.5px solid rgba(255,255,255,0.07)",
                    borderLeft: `3px solid ${exp.color}`,
                    borderRadius: "0 16px 16px 0",
                    padding: "20px 24px",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <h3 style={{ color: "#fff", fontSize: 17, fontWeight: 700 }}>
                      {exp.role}
                    </h3>
                    <span
                      style={{
                        color: exp.color,
                        fontSize: 12,
                        fontWeight: 600,
                        background: `${exp.color}15`,
                        padding: "4px 12px",
                        borderRadius: 999,
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p style={{ color: "#a78bfa", fontSize: 13, marginBottom: 8 }}>
                    {exp.company}
                  </p>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.6 }}>
                    {exp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <div
        style={{
          flex: 1,
          background: "rgba(255,255,255,0.03)",
          border: "1.5px solid rgba(255,255,255,0.08)",
          borderRadius: 24,
          padding: 32,
          position: "relative",
          overflow: "hidden",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Glow Effect */}
        <div
          style={{
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "rgba(108,99,255,0.15)",
            filter: "blur(70px)",
            top: -60,
            right: -60,
          }}
        />

        <div style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              width: 70,
              height: 70,
              borderRadius: 20,
              background: "linear-gradient(135deg,#6C63FF,#00D9FF)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              marginBottom: 24,
              boxShadow: "0 10px 30px rgba(108,99,255,0.35)",
            }}
          >
            📩
          </div>

          <h3
            style={{
              color: "#fff",
              fontSize: 30,
              fontWeight: 800,
              marginBottom: 14,
              fontFamily: "'Syne', sans-serif",
              lineHeight: 1.2,
            }}
          >
            Have a project in mind?
          </h3>

          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.8,
              marginBottom: 30,
              fontSize: 15,
            }}
          >
            Whether you need a modern website, creative editing, branding,
            or digital marketing solutions — I’m always excited to work on
            innovative ideas and help bring them to life.
          </p>

          <a
            href="mailto:akashak00001@gmail.com"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              background: "rgba(255,255,255,0.05)",
              border: "1.5px solid rgba(255,255,255,0.08)",
              borderRadius: 18,
              padding: "18px 22px",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.border =
                "1.5px solid rgba(108,99,255,0.5)";
              e.currentTarget.style.boxShadow =
                "0 10px 35px rgba(108,99,255,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.border =
                "1.5px solid rgba(255,255,255,0.08)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div>
              <div
                style={{
                  color: "#6C63FF",
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 4,
                  letterSpacing: 1,
                }}
              >
                EMAIL ME
              </div>

              <div
                style={{
                  color: "#fff",
                  fontSize: 17,
                  fontWeight: 600,
                }}
              >
                akashak00001@gmail.com
              </div>
            </div>

            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "linear-gradient(135deg,#6C63FF,#4F46E5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 22,
                flexShrink: 0,
              }}
            >
              →
            </div>
          </a>

          <div
            style={{
              marginTop: 32,
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            {[
              "Web Development",
              "UI/UX Design",
              "Video Editing",
              "Branding",
              "SEO",
            ].map((item, i) => (
              <span
                key={i}
                style={{
                  background: "rgba(108,99,255,0.12)",
                  border: "1px solid rgba(108,99,255,0.2)",
                  color: "#a78bfa",
                  padding: "8px 14px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.07)",
          background: "#060810",
          padding: "28px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 17,
              color: "#fff",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg,#6C63FF,#00D9FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {"</>"}
            </span>{" "}
            {/* DevFolio. */}
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 13,
                  textDecoration: "none",
                }}
              >
                {l}
              </a>
            ))}
          </div>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>
            © 2024 Akash Prajapat. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}