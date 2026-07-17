/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play, Send } from "lucide-react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import TextReveal from "@/components/TextReveal";
import Magnetic from "@/components/Magnetic";
import Footer from "@/components/Footer";
import { projects } from "@/lib/projects";
import Link from "next/link";

/* ════════════════════════════════════════════
   SOCIAL SVG ICONS (inline, no dependencies)
   ════════════════════════════════════════════ */

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);


const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Behance = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
  </svg>
);

/* ════════════════════════════════════════════
   SECTION COMPONENTS
   ════════════════════════════════════════════ */

/* ─── HERO ─── */
function HeroSection() {
  const { scrollY } = useScroll();
  const [videoReady, setVideoReady] = useState(false);

  const premX = useTransform(scrollY, [0, 500], ["0%", "-25%"]);
  const dangarX = useTransform(scrollY, [0, 500], ["0%", "25%"]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 py-8 overflow-hidden"
    >
      <div className="film-grain" />

      {/* Background cinematic video — static, no scroll scale for performance */}
      <div className="absolute inset-0 bg-bg">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          style={{ opacity: videoReady ? 0.4 : 0, willChange: "auto" }}
          aria-hidden="true"
        >
          <source src="/IMG_8259.mp4" type="video/mp4" />
        </video>
        {/* Dark gradient overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/30 to-bg/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-bg/50" />
      </div>

      {/* Top Editorial Row */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ opacity }}
        className="relative z-10 flex justify-between items-start pt-20"
      >
        <div className="flex flex-col gap-1">
          <span className="text-[10px] tracking-[0.2em] uppercase text-text-secondary font-sans">Filmmaker &</span>
          <span className="text-[10px] tracking-[0.2em] uppercase text-text-secondary font-sans">Visual Artist</span>
        </div>
        <div className="hidden md:flex flex-col gap-1 items-end">
          <span className="text-[10px] tracking-[0.2em] uppercase text-text-secondary font-sans">Folio</span>
          <span className="text-[10px] tracking-[0.2em] uppercase text-text-secondary font-sans">2026</span>
        </div>
      </motion.div>

      {/* Center Cinematic Typography */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-col w-full items-center justify-center pointer-events-none mt-12 md:mt-0 flex-grow"
      >
        {/* Single h1 wrapping both name parts for correct heading hierarchy */}
        <h1
          className="w-full max-w-[1400px] flex flex-col relative"
          style={{ overflow: "visible" }}
          aria-label="Prem Dangar"
        >
          <motion.div style={{ x: premX, willChange: "transform" }} className="w-full flex justify-start" aria-hidden="true">
            <span
              className="font-serif leading-[0.88] tracking-[-0.03em] text-[clamp(3.5rem,15vw,16rem)] text-text-primary pl-4 md:pl-12 block"
              style={{ paddingBottom: "0.08em" }}
            >
              <TextReveal as="span" splitBy="char" staggerDelay={0.05} delay={0.2}>
                PREM
              </TextReveal>
            </span>
          </motion.div>

          <motion.div style={{ x: dangarX, willChange: "transform" }} className="w-full flex justify-end -mt-[4vw] md:-mt-[6vw]" aria-hidden="true">
            <span
              className="font-serif italic leading-[0.88] tracking-[-0.03em] text-[clamp(3.5rem,15vw,16rem)] text-text-primary pr-4 md:pr-12 block"
              style={{ paddingBottom: "0.12em" }}
            >
              <TextReveal as="span" splitBy="char" staggerDelay={0.05} delay={0.5}>
                DANGAR
              </TextReveal>
            </span>
          </motion.div>
        </h1>
      </motion.div>

      {/* Bottom Editorial Row & CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ opacity }}
        className="relative z-10 flex justify-between items-end pb-8"
      >
        <div className="flex flex-col gap-1">
          <span className="text-[10px] tracking-[0.2em] uppercase text-text-secondary font-sans">Based in</span>
          <span className="text-[10px] tracking-[0.2em] uppercase text-text-secondary font-sans">Mumbai, India</span>
        </div>

        {/* Floating Circular Badge CTA */}
        <Magnetic strength={0.5}>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-border flex items-center justify-center group hover:bg-white transition-all duration-500 hover:scale-105 cursor-pointer pointer-events-auto"
          >
            <span className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-text-primary font-sans text-center group-hover:text-black transition-colors duration-500 leading-relaxed">
              Explore<br />Work
            </span>
          </a>
        </Magnetic>
      </motion.div>
    </section>
  );
}


/* ─── WORK SECTION ─── */
function WorkSection() {
  return (
    <section id="work" className="py-32 md:py-44 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20 md:mb-28">
          <TextReveal
            as="p"
            className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-5"
            delay={0}
          >
            Selected Work
          </TextReveal>
          <TextReveal
            as="h2"
            className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-text-primary leading-[1.05]"
            delay={0.1}
          >
            Projects
          </TextReveal>
        </div>

        {/* Project List */}
        <div className="space-y-20 md:space-y-32">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const hasMultipleImages = project.slug === "3d-works" && !!project.videos && project.videos.length > 0;
  const images = hasMultipleImages ? (project.videos!.map(v => v.thumbnail).filter(Boolean) as string[]) : [];

  useEffect(() => {
    if (!hasMultipleImages || images.length === 0) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds for a slower, cinematic feel
    return () => clearInterval(interval);
  }, [hasMultipleImages, images.length]);



  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/work/${project.slug}`} className="group block">
        {/* Image / Thumbnail */}
        <div className="relative aspect-[16/9] w-full overflow-hidden mb-6 md:mb-8 bg-black">
          {hasMultipleImages && images.length > 0 ? (
            images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${project.title} — image ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms] ease-[0.16,1,0.3,1] group-hover:scale-[1.04] ${
                  idx === currentImageIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              />
            ))
          ) : project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[0.16,1,0.3,1] group-hover:scale-[1.04]"
              style={project.slug === "the-dream" ? { filter: "brightness(0.75) contrast(1.15) saturate(0.45)" } : undefined}
            />
          ) : (
            <div className="absolute inset-0 img-placeholder transition-transform duration-[1200ms] ease-[0.16,1,0.3,1] group-hover:scale-[1.04]" />
          )}
          {/* Overlay with title */}
          <div className="absolute inset-0 z-20 flex items-end p-6 md:p-10 bg-gradient-to-t from-black/60 via-transparent to-transparent">
            <div className="flex items-end justify-between w-full">
              <div>
                <span className="text-[10px] tracking-[0.25em] uppercase text-white/50 font-sans block mb-2">
                  {project.category}
                </span>
                <h3 className="font-serif text-[clamp(1.5rem,4vw,3.5rem)] text-white leading-[1.05]">
                  {project.title}
                </h3>
              </div>
              <div className="hidden md:block">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="flex items-start justify-between gap-8">
          <p className="text-text-secondary text-sm md:text-base font-sans font-light max-w-2xl leading-[1.8]">
            {project.description}
          </p>
          <span className="text-[11px] tracking-[0.15em] text-text-muted font-sans shrink-0 hidden md:block mt-1">
            {project.year}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

/* ─── ABOUT SECTION ─── */
function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={ref} className="py-32 md:py-44 px-6 md:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <TextReveal
          as="p"
          className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-5"
        >
          About
        </TextReveal>

        {/* Editorial headline */}
        <div className="mb-16 md:mb-24 max-w-4xl">
          <TextReveal
            as="h2"
            className="font-serif italic text-[clamp(2rem,5vw,4rem)] text-text-primary leading-[1.15]"
            delay={0.1}
          >
            Inspired by imagination. Driven by storytelling.
          </TextReveal>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          {/* Left — Image placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] overflow-hidden group"
          >
            <div className="w-full h-full transition-transform duration-[1200ms] ease-[0.16,1,0.3,1] group-hover:scale-[1.04]">
              <motion.img 
                src="/prem-dangar-portrait.jpg" 
                alt="Prem Dangar" 
                loading="lazy"
                decoding="async"
                style={{ y }}
                className="absolute -top-[10%] left-0 w-full h-[120%] object-cover" 
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent z-10" />
          </motion.div>

          {/* Right — Editorial text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center"
          >
            <p className="text-text-secondary font-sans font-light text-base md:text-[1.0625rem] leading-[1.85] mb-10">
              Marvel films were my introduction to filmmaking, but creativity is what made me stay. What began as curiosity about how impossible worlds were created has grown into a passion for editing, cinematography, VFX, and visual storytelling.
            </p>
            <p className="text-text-secondary font-sans font-light text-base md:text-[1.0625rem] leading-[1.85] mb-10">
              Whether I&apos;m cutting a documentary, crafting a music video, or building cinematic visuals, my goal is always the same: the audience should feel exactly what I felt while creating it. Every edit, transition, and visual choice exists to serve the story not distract from it.
            </p>
            <p className="text-text-secondary font-sans font-light text-base md:text-[1.0625rem] leading-[1.85]">
              I&apos;m currently building my skills across filmmaking and visual effects, with the ambition of creating work for feature films, game cinematics, documentaries, and music videos. One day, I hope to either build my own creative studio or contribute to world-class productions at studios like Marvel or Sony.
            </p>

            {/* Small Quote */}
            <p className="font-serif italic text-text-muted text-base md:text-lg leading-[1.7] border-l border-border-hover pl-6 py-2 my-10">
              &ldquo;If the audience feels what I imagined, the story has done its job.&rdquo;
            </p>

            {/* Thin divider */}
            <div className="h-px w-12 bg-border-hover mt-4 mb-8" />

            {/* Roles */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-4">
              {["Filmmaker", "VFX Artist", "Video Editor", "3D Artist", "Motion Designer", "Storyteller"].map(
                (role) => (
                  <span
                    key={role}
                    className="text-[11px] tracking-[0.2em] text-text-muted font-sans uppercase"
                  >
                    {role}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── SHOWREEL SECTION ─── */
function ShowreelSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="showreel" ref={ref} className="py-32 md:py-44 px-6 md:px-12 border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <TextReveal
          as="p"
          className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-5"
        >
          Showreel
        </TextReveal>
        <TextReveal
          as="h2"
          className="font-serif text-[clamp(2rem,5vw,4rem)] text-text-primary leading-[1.05] mb-16 md:mb-20"
          delay={0.1}
        >
          The Work in Motion
        </TextReveal>

        {/* Video Placeholder */}
        <motion.a
          href="https://youtu.be/sjMK5stqNDk"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-video w-full max-w-5xl mx-auto overflow-hidden border border-border group cursor-pointer block"
          data-cursor-hover
        >
          <img src="/showreel-thumbnail.png" alt="Prem Dangar Showreel 2026 cinematic still" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[0.16,1,0.3,1] group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-[1200ms]" />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/5 transition-all duration-500">
              <Play className="w-7 h-7 md:w-8 md:h-8 text-white ml-1" />
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
}

/* ─── SKILLS SECTION ─── */
function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const software = [
    { name: "Premiere Pro", category: "Editing" },
    { name: "After Effects", category: "VFX / Motion" },
    { name: "Blender", category: "3D Modeling" },
    { name: "Maya", category: "3D Animation" },
    { name: "Nuke", category: "Compositing" },
    { name: "Photoshop", category: "Design" },
  ];

  return (
    <section id="skills" ref={ref} className="py-32 md:py-44 px-6 md:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20 md:mb-28">
          <TextReveal
            as="p"
            className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-5"
          >
            Tools
          </TextReveal>
          <TextReveal
            as="h2"
            className="font-serif text-[clamp(2rem,5vw,4rem)] text-text-primary leading-[1.05]"
            delay={0.1}
          >
            Software
          </TextReveal>
        </div>

        {/* Typography Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {software.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group border-t border-border py-8 md:py-10 px-4 md:px-6 flex items-center justify-between hover:bg-bg-elevated/50 transition-colors duration-500 cursor-default"
            >
              <div>
                <h3 className="font-serif text-2xl md:text-3xl text-text-primary leading-[1.2] group-hover:translate-x-2 transition-transform duration-500">
                  {item.name}
                </h3>
              </div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT SECTION ─── */
function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 4000);
    }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="py-32 md:py-44 px-6 md:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Large heading */}
        <div className="mb-16 md:mb-24 max-w-3xl">
          <TextReveal
            as="p"
            className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-5"
          >
            Contact
          </TextReveal>
          <TextReveal
            as="h2"
            className="font-serif italic text-[clamp(2rem,5vw,4rem)] text-text-primary leading-[1.15]"
            delay={0.1}
          >
            Let&apos;s create something cinematic together.
          </TextReveal>
        </div>

        {/* Two column: form + info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="text-[10px] tracking-[0.25em] uppercase text-text-muted font-sans block mb-3"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="w-full bg-transparent border-b border-border py-3 text-sm leading-[1.6] text-text-primary font-sans font-light placeholder:text-text-muted/50 focus:border-text-secondary transition-colors duration-300"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="text-[10px] tracking-[0.25em] uppercase text-text-muted font-sans block mb-3"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="w-full bg-transparent border-b border-border py-3 text-sm leading-[1.6] text-text-primary font-sans font-light placeholder:text-text-muted/50 focus:border-text-secondary transition-colors duration-300"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="text-[10px] tracking-[0.25em] uppercase text-text-muted font-sans block mb-3"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full bg-transparent border-b border-border py-3 text-sm leading-[1.8] text-text-primary font-sans font-light placeholder:text-text-muted/50 focus:border-text-secondary transition-colors duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit */}
            <div className="pt-4">
              {isSubmitted ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[11px] tracking-[0.15em] uppercase text-text-secondary font-sans h-10 flex items-center"
                >
                  Message sent. I&apos;ll be in touch.
                </motion.p>
              ) : (
                <Magnetic>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="text-[11px] tracking-[0.2em] uppercase text-text-primary font-sans font-medium flex items-center gap-3 hover:opacity-70 transition-opacity cursor-pointer group disabled:opacity-50 disabled:cursor-wait"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                      <Send className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </Magnetic>
              )}
            </div>
          </motion.form>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-2">
                  Email
                </p>
                <a
                  href="mailto:premdangar05@gmail.com"
                  className="text-text-primary font-sans text-sm hover:opacity-70 transition-opacity"
                >
                  premdangar05@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-2">
                  Location
                </p>
                <p className="text-text-secondary font-sans text-sm">
                  Mumbai, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 lg:mt-0">
              <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-4">
                Connect
              </p>
              <div className="flex items-center gap-4">
                {[
                  { Icon: Instagram, href: "https://www.instagram.com/prem.dangar05/?hl=en", label: "Instagram" },
                  { Icon: Linkedin, href: "https://www.linkedin.com/in/prem-dangar-5745b9245", label: "LinkedIn" },
                  { Icon: Behance, href: "https://www.behance.net/premdangar", label: "Behance" },
                ].map(({ Icon, href, label }) => (
                  <Magnetic key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-hover hover:-translate-y-[2px] transition-all duration-300"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   MAIN PAGE
   ════════════════════════════════════════════ */

export default function Home() {
  const [loaderDone, setLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <>
      <CustomCursor />

      {/* Loader */}
      <AnimatePresence>
        {!loaderDone && <Loader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence>
        {loaderDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Navbar />
            <main>
              <HeroSection />
              <WorkSection />
              <AboutSection />
              <ShowreelSection />
              <SkillsSection />
              <ContactSection />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
