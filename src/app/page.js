"use client"
import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  FaHtml5,
  FaCss3Alt,
  FaWhatsapp,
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
import { DiVisualstudio, DiMysql } from "react-icons/di";
import { TbBrandAdobePhotoshop, TbBrandAdobePremier } from "react-icons/tb";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Experience",];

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
    { name: "MySql", icon: <DiMysql />, color: "#4479A1" },
  ],
  Editing: [
    // {
    //   name: "Photoshop",
    //   icon: <TbBrandAdobePhotoshop />,
    //   color: "#31A8FF",
    // },
    {
      name: "Premiere Pro",
      icon: <TbBrandAdobePremier />,
      color: "#9999FF",
    },
    {
      name: "Cap Cut",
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
    title: "True Talk",
    image: "/truetalk.png",
    link: "http://truetalk.co.in/",
    desc: "TrueTalk is a safe and modern mental wellness platform where users can connect with trusted counselors, track moods, share thoughts, and heal through supportive conversations in a calm digital space..",
    tags: ["Next.js", "Tailwind CSS", "Stripe"],
    color: "#6C63FF",
    emoji: "🛍️",
  },
  {
    title: "Web Design",
    image: "/webdesign.png",
    link: "#",
    desc: "A productivity app to manage tasks with team collaboration, drag & drop, and notifications.",
    tags: ["React", "Node.js", "MongoDB"],
    color: "#00D9FF",
    emoji: "✅",
  },
  {
    title: "Portfolio",
    image: "/portfolio.png",
    link: "#",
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

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const zoomIn = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const sectionReveal = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.98,
    filter: "blur(3px)",
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",

    transition: {
      duration: 0.6,
      ease: "easeOut",
    },

  },
};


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

function SkillCard({ skill }) {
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
      <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{skill.name}</div>
    </div>
  );
}

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  const isDummyLink = !project.link || project.link === "#";
  
  return (
    <div
      onClick={() => {
        if (!isDummyLink) {
          window.open(project.link, "_blank");
        }
      }}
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
        cursor: isDummyLink ? "default" : "pointer",
        perspective: 1000,
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: 14,
          overflow: "hidden",
          marginBottom: 18,
          border: `1px solid ${project.color}33`,
          height: 220,
        }}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            style={{
              objectFit: "cover",
              transition: "transform 0.5s ease",
            }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", background: "rgba(255,255,255,0.05)" }} />
        )}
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
      {!isDummyLink && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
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
      )}
    </div>
  );
}

export default function DevFolio() {
  const [activeSkillTab, setActiveSkillTab] = useState("All");
  const [typedText, setTypedText] = useState("");
  const heroRef = useRef(null);

  const roles = ["Full Stack Developer", "Video Editor", "MERN Stack Dev", "Next.js Expert",];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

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
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      const scrollPosition = window.scrollY + 220; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 18 }, (_, i) => ({
      size: `${Math.random() * 10 + 4}px`,
      color:
        i % 3 === 0
          ? "#6C63FF"
          : i % 3 === 1
            ? "#00D9FF"
            : "#a78bfa",
      opacity: Math.random() * 0.4 + 0.1,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 3,
    }));

    setParticles(generatedParticles);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 14,
      },
    },
  };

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
      <motion.div
        className="scroll-bar"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "left",
        }}
      />

      {/* FLOATING HEADER */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          transition: "all 0.3s ease",
          background: scrolled ? "rgba(8, 11, 26, 0.75)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid transparent",
          padding: scrolled ? "12px 24px" : "20px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* Logo */}
          <a
            href="#home"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "#fff",
              textDecoration: "none",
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
            </span>
            Akash.
          </a>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
            }}
            className="nav-links-desktop"
          >
            {NAV_LINKS.concat("Contact").map((link) => {
              const id = link.toLowerCase();
              const isActive = activeSection === id;
              return (
                <a
                  key={link}
                  href={`#${id}`}
                  style={{
                    color: isActive ? "#a78bfa" : "rgba(255, 255, 255, 0.6)",
                    fontSize: 14,
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                    position: "relative",
                    padding: "4px 0",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)";
                  }}
                >
                  {link}
                  {isActive && (
                    <motion.span
                      layoutId="activeSectionIndicator"
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 2,
                        background: "linear-gradient(90deg, #6C63FF, #00D9FF)",
                        borderRadius: 2,
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: 8,
              padding: 8,
              cursor: "pointer",
              color: "#fff",
            }}
            className="mobile-menu-btn"
          >
            {isMobileMenuOpen ? (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                background: "rgba(8, 11, 26, 0.95)",
                backdropFilter: "blur(16px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                padding: "24px 0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                zIndex: 9998,
              }}
            >
              {NAV_LINKS.concat("Contact").map((link) => {
                const id = link.toLowerCase();
                const isActive = activeSection === id;
                return (
                  <a
                    key={link}
                    href={`#${id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      color: isActive ? "#a78bfa" : "rgba(255, 255, 255, 0.7)",
                      fontSize: 16,
                      fontWeight: 600,
                      textDecoration: "none",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {link}
                  </a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <motion.section
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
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
          willChange: "transform, opacity",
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
            <motion.div
              className="hero-text"
              variants={fadeLeft}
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

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false }}
              >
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
              </motion.div>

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
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    y: -4,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}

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
                </motion.button>
                <motion.a
                  whileHover={{
                    scale: 1.05,
                    y: -4,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}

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
                </motion.a>
                <motion.a
                  whileHover={{
                    scale: 1.05,
                    y: -4,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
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
                </motion.a>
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
            </motion.div>

            {/* Right - 3D Visual */}
            <motion.div
              className="hero-visual"
              variants={fadeRight}
              style={{
                flex: "0 0 auto",
                width: "min(380px, 85vw)",
                height: "min(380px, 85vw)",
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
                  overflow: "hidden",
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
                <Image
                  src="/akashIMG.jpeg"
                  alt="Profile"
                  fill
                  sizes="(max-width: 768px) 280px, 380px"
                  priority
                  className="hero-profile-img"
                  style={{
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
                { icon: <SiCanva />, anim: "orbitY", color: "#00C4CC", sz: 38 },
                {
                  icon: <TbBrandAdobePhotoshop />,
                  anim: "orbitX",
                  color: "#31A8FF",
                  sz: 40,
                  delay: "-3s",
                },
                {
                  icon: <SiMongodb />,
                  anim: "orbitY",
                  color: "#339933",
                  sz: 36,
                  delay: "-2s",
                },
              ].map((orb, i) => (
                <div
                  key={i}
                  className="orbit-icon"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: orb.sz,
                    height: orb.sz,
                    marginTop: -orb.sz / 2,
                    marginLeft: -orb.sz / 2,

                    background: `${orb.color}15`,
                    border: `1.5px solid ${orb.color}55`,

                    color: orb.color,

                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    fontSize: 20,

                    boxShadow: `0 0 18px ${orb.color}33`,

                    animation: `${orb.anim} ${6 + i * 1.5}s linear ${orb.delay || "0s"
                      } infinite`,

                    backdropFilter: "blur(8px)",
                    zIndex: 10,
                  }}
                >
                  {orb.icon}
                </div>
              ))}
            </motion.div>
          </div>
        </div >
      </motion.section >

      {/* ABOUT */}
      <motion.section
        id="about"
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.25,
        }}
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(0,217,255,0.06) 0%, transparent 70%), #080B1A",
        }
        }
      >
        <div className="section-inner">
          <span style={sectionLabelStyle}>ABOUT ME</span>
          <div
            className="about-inner"
            style={{ display: "flex", gap: 60, alignItems: "center" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false }}
              style={{ flex: 1 }}>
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
            </motion.div>
          </div>
        </div>
      </motion.section >

      {/* SKILLS */}
      <motion.section
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.25,
        }}
        id="skills" style={{ background: "#080B1A" }
        }>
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
                onClick={() => setActiveSkillTab(tab)}
                style={{
                  background:
                    activeSkillTab === tab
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

          <motion.div
            key={activeSkillTab}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid-skills"
          >
            {(
              activeSkillTab === "All"
                ? Object.values(SKILLS).flat()
                : SKILLS[activeSkillTab] || []
            ).map((skill) => (
              <motion.div key={skill.name} variants={itemVariants}>
                <SkillCard skill={skill} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section >

      {/* PROJECTS */}
      <motion.section
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.15,
        }}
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

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid-projects"
            style={{ marginTop: 40 }}
          >
            {PROJECTS.map((p) => (
              <motion.div key={p.title} variants={itemVariants}>
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section >

      {/* EXPERIENCE */}
      <motion.section
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.25,
        }} id="experience" style={{ background: "#080B1A" }}>
        <div className="section-inner">
          <span style={sectionLabelStyle}>EXPERIENCE & ACHIEVEMENTS</span>

          <h2
            style={{
              ...sectionTitleStyle,
              fontSize: "clamp(28px, 5vw, 52px)",
              lineHeight: 1.2,
            }}
          >
            My <span style={{ color: "#6C63FF" }}>Journey</span>
          </h2>

          {/* Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="stats-grid"
            style={{
              marginBottom: 56,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: 20,
            }}
          >
            {STATS.map((s, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                style={{
                  background: "rgba(108,99,255,0.08)",
                  border: "1.5px solid rgba(108,99,255,0.2)",
                  borderRadius: 16,
                  padding: "28px 20px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "clamp(30px,5vw,40px)",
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

                <div
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 13,
                  }}
                >
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Timeline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 0,
            }}
          >
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={i}
                className="experience-card"
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                style={{
                  display: "flex",
                  gap: 20,
                  paddingBottom: 36,
                  position: "relative",
                }}
              >
                {/* Left Line */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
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
                        minHeight: 50,
                      }}
                    />
                  )}
                </div>

                {/* Content */}
                <div
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1.5px solid rgba(255,255,255,0.07)",
                    borderLeft: `3px solid ${exp.color}`,
                    borderRadius: "0 16px 16px 0",
                    padding: "20px 24px",
                    flex: 1,
                    width: "100%",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: 10,
                      marginBottom: 8,
                      alignItems: "center",
                    }}
                  >
                    <h3
                      style={{
                        color: "#fff",
                        fontSize: "clamp(16px,3vw,18px)",
                        fontWeight: 700,
                        margin: 0,
                      }}
                    >
                      {exp.role}
                    </h3>

                    <span
                      style={{
                        color: exp.color,
                        fontSize: 12,
                        fontWeight: 600,
                        background: `${exp.color}15`,
                        padding: "5px 12px",
                        borderRadius: 999,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  {exp.company && (
                    <p
                      style={{
                        color: "#a78bfa",
                        fontSize: 13,
                        marginBottom: 10,
                      }}
                    >
                      {exp.company}
                    </p>
                  )}

                  <p
                    style={{
                      color: "rgba(255,255,255,0.55)",
                      fontSize: 14,
                      lineHeight: 1.7,
                    }}
                  >
                    {exp.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section >

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(0,217,255,0.06) 0%, transparent 70%), #080B1A",
        }}
      >
        <div className="section-inner">
          <span style={sectionLabelStyle}>CONTACT</span>
          <h2 style={sectionTitleStyle}>
            Get in <span style={{ color: "#6C63FF" }}>touch</span>
          </h2>
          
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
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
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          position: "relative",
          overflow: "hidden",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          background:
            "radial-gradient(circle at top left, rgba(108,99,255,0.12), transparent 35%), #060810",
          padding: "60px 24px 30px",
        }}
      >
        {/* Glow Effect */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -120,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(108,99,255,0.12)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Top */}
          <div
            className="footer-top"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: 40,
              marginBottom: 40,
            }}
          >
            {/* Logo + About */}
            <div style={{ maxWidth: 340 }}>
              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 30,
                  fontWeight: 800,
                  marginBottom: 14,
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
                Akash.
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.8,
                  fontSize: 14,
                }}
              >
                Crafting modern websites, immersive UI experiences, and powerful
                digital products with creativity and performance.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4
                style={{
                  color: "#fff",
                  marginBottom: 18,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                Navigation
              </h4>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {NAV_LINKS.concat("Contact").map((l) => (
                  <a
                    key={l}
                    href={`#${l.toLowerCase()}`}
                    style={{
                      color: "rgba(255,255,255,0.5)",
                      fontSize: 14,
                      textDecoration: "none",
                      transition: "0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#6C63FF";
                      e.currentTarget.style.transform = "translateX(4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color =
                        "rgba(255,255,255,0.5)";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4
                style={{
                  color: "#fff",
                  marginBottom: 18,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                Contact
              </h4>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <a
                  href="mailto:akashak00001@gmail.com"
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    fontSize: 14,
                  }}
                >
                  akashak00001@gmail.com
                </a>

                <a
                  href="https://wa.me/9166424023"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <FaWhatsapp color="#25D366" size={18} /> WhatsApp
                </a>

                <span
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 14,
                  }}
                >
                  📍 India
                </span>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.08)",
              paddingTop: 22,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 14,
            }}
          >
            <p
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: 13,
              }}
            >
              © 2026 Akash Prajapat. All rights reserved.
            </p>

            <p
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: 13,
              }}
            >
              Designed & Developed by Akash
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
