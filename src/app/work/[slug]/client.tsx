/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { projects } from "@/lib/projects";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";

function TextRevealSimple({
  children,
  className = "",
  delay = 0,
}: {
  children: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <span className={className}>
      <span ref={ref} className="inline-block overflow-hidden pl-[0.3em] -ml-[0.3em] pr-[0.3em] -mr-[0.3em] pt-[0.3em] -mt-[0.3em] pb-[0.3em] -mb-[0.3em]">
        <motion.span
          className="inline-block"
          initial={{ y: "110%" }}
          animate={isInView ? { y: "0%" } : { y: "110%" }}
          transition={{
            duration: 0.7,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {children}
        </motion.span>
      </span>
    </span>
  );
}

/* ─── EDITS PAGE — special layout for multi-video projects ─── */
function EditsPage({ project }: { project: ReturnType<typeof projects.find> & object }) {
  const p = project as NonNullable<typeof project>;
  const currentIndex = projects.findIndex((pr) => pr.slug === p.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen bg-bg">
      <CustomCursor />

      {/* Back Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6"
      >
        <Link
          href="/#work"
          aria-label="Back to work"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary transition-colors font-sans"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </Link>
      </motion.div>

      {/* Hero Header */}
      <section className="pt-32 pb-16 md:pt-44 md:pb-20 px-6 md:px-12 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-6"
          >
            {p.category}
          </motion.p>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <h1
              className="font-serif text-[clamp(4rem,12vw,10rem)] text-text-primary leading-[0.9]"
              style={{ overflow: "visible", paddingBottom: "0.06em" }}
            >
              <TextRevealSimple delay={0.4}>{p.title}</TextRevealSimple>
            </h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex gap-10 md:gap-16 shrink-0 pb-2"
            >
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-1">Year</p>
                <p className="text-text-secondary font-sans text-sm">{p.year}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-1">Role</p>
                <p className="text-text-secondary font-sans text-sm">{p.role}</p>
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="font-serif italic text-[clamp(1rem,2.5vw,1.5rem)] text-text-secondary leading-[1.7] max-w-3xl mt-10"
          >
            {p.description}
          </motion.p>
        </div>
      </section>

      {/* Video Grid */}
      <section className="px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-12"
          >
            Watch
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {p.videos?.map((video, i) => (
              <motion.a
                key={i}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="group relative aspect-video w-full overflow-hidden border border-border block cursor-pointer"
                aria-label={`Watch ${video.label}`}
              >
                {video.thumbnail ? (
                  <img
                    src={video.thumbnail}
                    alt={`${p.title} — ${video.label}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="absolute inset-0 img-placeholder transition-transform duration-700 group-hover:scale-[1.04]" />
                )}
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white ml-1" aria-hidden="true">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                </div>

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-white/50 font-sans block mb-2">
                    {p.category}
                  </span>
                  <span className="font-serif text-2xl md:text-3xl text-white leading-[1.1]">
                    {video.label}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* About this work */}
      <section className="px-6 md:px-12 pb-24 md:pb-32 border-t border-border pt-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-8">The Process</p>
            <p className="text-text-secondary font-sans font-light text-base md:text-lg leading-[1.8] whitespace-pre-line">
              {p.process}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Software */}
      <section className="px-6 md:px-12 pb-24 md:pb-32 border-t border-border pt-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-8">Software Used</p>
            <div className="flex flex-wrap gap-3">
              {p.software.map((sw) => (
                <span
                  key={sw}
                  className="text-[11px] tracking-[0.1em] text-text-secondary font-sans py-2 px-4 border border-border"
                >
                  {sw}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Next Project */}
      <section className="border-t border-border">
        <Link href={`/work/${nextProject.slug}`} className="group block px-6 md:px-12 py-20 md:py-28">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-4">Next Project</p>
              <h2 className="font-serif text-[clamp(2rem,6vw,5rem)] text-text-primary leading-[1.1] group-hover:translate-x-4 transition-transform duration-500">
                {nextProject.title}
              </h2>
            </div>
            <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        </Link>
      </section>

      <Footer />
    </div>
  );
}

export default function CaseStudyClientPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projects.find((p) => p.slug === slug);

  // Find next project for navigation
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  if (!project) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-text-primary mb-4">
            Project not found
          </h1>
          <Link
            href="/#work"
            className="text-[11px] tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary transition-colors font-sans"
          >
            ← Back to Work
          </Link>
        </div>
      </div>
    );
  }

  // Use special layout for multi-video projects
  if (project.videos && project.videos.length > 0) {
    return <EditsPage project={project} />;
  }

  return <StandardCaseStudyPage project={project} nextProject={nextProject} />;
}

function StandardCaseStudyPage({
  project,
  nextProject,
}: {
  project: (typeof projects)[0];
  nextProject: (typeof projects)[0];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "15%"]);

  return (
    <div className="min-h-screen bg-bg">
      <CustomCursor />

      {/* Back Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6"
      >
        <Link
          href="/#work"
          aria-label="Back to work"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary transition-colors font-sans"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </Link>
      </motion.div>

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Category */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-6"
          >
            {project.category}
          </motion.p>

          {/* Title */}
          <h1
            className="font-serif text-[clamp(3rem,10vw,8rem)] text-text-primary leading-[0.92] mb-6"
            style={{ overflow: "visible", paddingBottom: "0.05em" }}
          >
            <TextRevealSimple delay={0.4}>{project.title}</TextRevealSimple>
          </h1>

          {/* Tagline */}
          {project.tagline && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-text-secondary font-sans font-light text-base md:text-[1.0625rem] leading-[1.75] mb-8"
            >
              {project.tagline}
            </motion.p>
          )}

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap gap-8 md:gap-16 border-t border-border pt-8"
          >
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-1">
                Year
              </p>
              <p className="text-text-secondary font-sans text-sm">
                {project.year}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-1">
                Role
              </p>
              <p className="text-text-secondary font-sans text-sm">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-text-muted font-sans mb-1">
                Software
              </p>
              <p className="text-text-secondary font-sans text-sm">
                {project.software.join(", ")}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero Image / Video Thumbnail */}
      <motion.section
        ref={heroRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="px-6 md:px-12 mb-24 md:mb-32 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          {project.youtubeUrl ? (
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${project.title} on YouTube`}
              className="relative aspect-video w-full overflow-hidden block group cursor-pointer"
            >
              <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                {project.thumbnail && (
                  <motion.img
                    src={project.thumbnail}
                    alt={`${project.title} — hero thumbnail`}
                    loading="eager"
                    decoding="async"
                    style={project.slug === "the-dream" ? { y: heroY, filter: "brightness(0.75) contrast(1.15) saturate(0.45)" } : { y: heroY }}
                    className="absolute -top-[10%] left-0 w-full h-[120%] object-cover"
                  />
                )}
                {!project.thumbnail && <div className="absolute inset-0 img-placeholder" />}
              </div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-20 h-20 rounded-full border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-white ml-1" aria-hidden="true">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
            </a>
          ) : (
            <div className="relative aspect-video w-full overflow-hidden">
              <div className="w-full h-full">
                {project.thumbnail ? (
                  <motion.img
                    src={project.thumbnail}
                    alt={`${project.title} — hero thumbnail`}
                    loading="eager"
                    decoding="async"
                    style={project.slug === "the-dream" ? { y: heroY, filter: "brightness(0.75) contrast(1.15) saturate(0.45)" } : { y: heroY }}
                    className="absolute -top-[10%] left-0 w-full h-[120%] object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 img-placeholder" />
                )}
              </div>
            </div>
          )}
        </div>
      </motion.section>

      {/* Content */}
      <div ref={sectionRef}>
        {/* Disclaimer */}
        {project.slug === 'nepathya' && (
          <section className="px-6 md:px-12 mb-12 md:mb-16">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="border border-white/10 p-6 md:p-8 bg-white/[0.02] backdrop-blur-sm"
                role="note"
                aria-label="Disclaimer"
              >
                <p className="text-[10px] tracking-[0.25em] uppercase text-text-muted font-sans mb-3 font-medium">
                  Disclaimer
                </p>
                <p className="text-text-secondary font-sans font-light text-sm md:text-base leading-[1.8]">
                  This is a preview version of Nepathya. The final cut cannot be shared publicly at this time due to ongoing film festival submissions.
                </p>
              </motion.div>
            </div>
          </section>
        )}

        {/* Overview */}
        <section className="px-6 md:px-12 mb-24 md:mb-32">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-6">
                Overview
              </p>
              <p className="font-serif italic text-[clamp(1.2rem,3vw,1.8rem)] text-text-primary leading-[1.65] mb-10">
                {project.description}
              </p>
              <p className="text-text-secondary font-sans font-light text-base md:text-[1.0625rem] leading-[1.85] whitespace-pre-line">
                {project.overview}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Gallery */}
        <section className="px-6 md:px-12 mb-24 md:mb-32">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
            >
              {project.gallery && project.gallery[0] ? (
                <img src={project.gallery[0]} alt={`${project.title} — behind the scenes, image 1`} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
              ) : (
                <div className="aspect-[4/3] img-placeholder" />
              )}
              {project.gallery && project.gallery[1] ? (
                <img src={project.gallery[1]} alt={`${project.title} — behind the scenes, image 2`} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
              ) : (
                <div className="aspect-[4/3] img-placeholder" />
              )}
            </motion.div>
          </div>
        </section>

        {/* Creative Process */}
        <section className="px-6 md:px-12 mb-24 md:mb-32">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-6">
                Creative Process
              </p>
              <p className="text-text-secondary font-sans font-light text-base md:text-[1.0625rem] leading-[1.85] whitespace-pre-line">
                {project.process}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Full-width gallery image */}
        <section className="px-6 md:px-12 mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-7xl mx-auto"
          >
            {project.gallery && project.gallery[2] ? (
              <img src={project.gallery[2]} alt={`${project.title} — cinematic still, image 3`} loading="lazy" decoding="async" className="w-full aspect-video object-cover" />
            ) : (
              <div className="aspect-video w-full img-placeholder" />
            )}
          </motion.div>
        </section>

        {/* Software Used */}
        <section className="px-6 md:px-12 mb-24 md:mb-32 border-t border-border pt-16">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-8">
                Software Used
              </p>
              <div className="flex flex-wrap gap-3">
                {project.software.map((sw) => (
                  <span
                    key={sw}
                    className="text-[11px] tracking-[0.15em] text-text-secondary font-sans py-2 px-4 border border-border"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Credits */}
        <section className="px-6 md:px-12 mb-24 md:mb-32">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-8">
                {project.slug === 'nepathya' ? 'Details & Credits' : 'Credits'}
              </p>
              <div className="space-y-4">
                {project.credits.map((credit, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b border-border pb-4"
                  >
                    <span className="text-[11px] tracking-[0.2em] uppercase text-text-muted font-sans">
                      {credit.role}
                    </span>
                    <span className="text-text-secondary font-sans text-sm leading-[1.6]">
                      {credit.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Next Project */}
        <section className="border-t border-border">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group block px-6 md:px-12 py-20 md:py-28"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-text-muted font-sans mb-5">
                  Next Project
                </p>
                <h2 className="font-serif text-[clamp(2rem,6vw,5rem)] text-text-primary leading-[1.05] group-hover:translate-x-4 transition-transform duration-500">
                  {nextProject.title}
                </h2>
              </div>
              <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
