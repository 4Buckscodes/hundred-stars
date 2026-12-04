"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ArrowDown, Menu, X, MessageCircle, Phone, ShieldCheck, Droplets, Sparkles, CheckCircle2, Layers3, Building2, Play, MoveUpRight } from "lucide-react";

const whatsapp = "https://wa.me/2347017906269?text=Hello%20Hundred%20Stars%2C%20I%27d%20like%20to%20enquire%20about%20your%20PVC%20panels.";
const photos = {
  lounge: "/images/teal-lounge.webp",
  installation: "/images/wall-panel-installation.webp",
  catalogue: "/images/colour-catalogue.webp",
};
const navLinks = [["Products", "#products"], ["Projects", "#projects"], ["Colours", "#colours"], ["About", "#about"]];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: .7, ease: "easeOut" } },
};

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} variants={fadeUp} initial={reduceMotion ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: .16 }} transition={{ delay }}>{children}</motion.div>;
}

function ParticleField() {
  const reduceMotion = useReducedMotion();
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {Array.from({ length: 24 }, (_, i) => <span key={i} className="hero-particle" style={{ left: `${(i * 41) % 100}%`, top: `${(i * 29) % 100}%`, animationDelay: `${(i % 9) * -.8}s`, animationDuration: `${9 + (i % 7) * 2}s`, animationPlayState: reduceMotion ? "paused" : "running" }} />)}
  </div>;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  return <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080a09]/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
      <a href="#home" className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#e8d48b] to-[#a47e2d] text-sm font-black text-black">HS</span>
        <span><strong className="block text-sm tracking-[.14em]">HUNDRED STARS</strong><small className="text-[9px] uppercase tracking-[.2em] text-white/45">Plastic Industry Ltd</small></span>
      </a>
      <div className="hidden items-center gap-8 md:flex">{navLinks.map(([label, href]) => <a key={href} href={href} className="nav-link text-[10px] font-semibold uppercase tracking-[.2em] text-white/55 transition hover:text-[#e5ce87]">{label}</a>)}<a href="#contact" className="rounded-full bg-[#e6d18c] px-5 py-3 text-xs font-bold text-[#17150f] transition hover:-translate-y-0.5 hover:bg-white">Request a quote <ArrowRight className="ml-1 inline" size={14}/></a></div>
      <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="rounded-full border border-white/15 p-2 md:hidden">{open ? <X size={19}/> : <Menu size={19}/>}</button>
    </div>
    {open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="border-t border-white/10 bg-[#080a09] px-6 py-4 md:hidden">{navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 text-xs uppercase tracking-widest text-white/70">{label}</a>)}<a href="#contact" onClick={() => setOpen(false)} className="mt-4 inline-block rounded-full bg-[#e6d18c] px-5 py-3 text-xs font-bold text-black">Request a quote</a></motion.div>}
  </nav>;
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="mb-12 max-w-3xl"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.32em] text-[#d4b96b]">{eyebrow}</p><h2 className="text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-6xl">{title}</h2>{copy && <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">{copy}</p>}</div>;
}

export default function Home() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const benefits = [
    [Droplets, "Moisture-conscious finishes", "PVC panel options suited to interior spaces where easy-care surfaces matter"],
    [ShieldCheck, "Practical and easy to maintain", "A clean, low-fuss finish for everyday residential and commercial use"],
    [Layers3, "A range of looks", "Explore plain, textured, marble-inspired and wood-look finishes"],
    [Building2, "Residential and commercial", "Ideas for homes, offices, hospitality spaces and other interiors"],
  ] as const;
  const ticker = ["Wall panel finishes", "Ceiling panel finishes", "Residential & commercial", "Proudly Nigerian"];
  return <main id="home" className="overflow-hidden bg-[#080a09] text-white">
    <Navigation/>
    <section className="relative flex min-h-[92svh] items-end overflow-hidden px-6 pb-20 pt-36 sm:pb-28">
      <Image src={photos.lounge} alt="Contemporary living room with teal and cream interior finishes" fill priority sizes="100vw" className="hero-image object-cover object-center opacity-60"/>
      <div className="absolute inset-0 bg-gradient-to-r from-[#050706]/95 via-[#050706]/65 to-[#050706]/15"/>
      <div className="absolute inset-0 bg-gradient-to-t from-[#080a09] via-transparent to-[#080a09]/25"/>
      <ParticleField/>
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.85,ease:"easeOut"}} className="max-w-4xl">
          <motion.span initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{delay:.2,duration:.6}} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-[9px] uppercase tracking-[.28em] text-white/75"><Sparkles size={12} className="text-[#e6d18c]"/> PVC panels & interior finishes</motion.span>
          <h1 className="mt-8 text-6xl font-black leading-[.92] tracking-[-.075em] sm:text-8xl lg:text-[7.5rem]">Make every<br/><span className="gold-text">surface matter.</span></h1>
          <p className="mt-7 max-w-xl text-base font-light leading-8 text-white/75 sm:text-lg">Explore PVC wall and ceiling panel finishes that bring a considered, polished look to residential and commercial spaces.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row"><a href="#products" className="cta-primary rounded-full bg-[#e6d18c] px-8 py-4 text-center text-xs font-bold text-[#17150f] transition">Explore our products <ArrowRight className="ml-2 inline" size={15}/></a><a href="#contact" className="rounded-full border border-white/35 bg-black/20 px-8 py-4 text-center text-xs font-semibold text-white transition hover:border-white">Speak to our team</a></div>
        </motion.div>
      </div>
      <a href="#products" className="absolute bottom-7 right-7 hidden items-center gap-3 text-[9px] uppercase tracking-[.25em] text-white/50 sm:flex">Discover more <ArrowDown size={14} className="animate-bounce"/></a>
      <div className="hero-scroll-line absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#d4b96b]/70 to-transparent"/>
    </section>

    <div className="ticker-wrap border-y border-white/10 bg-[#101411] py-5"><div className="ticker-track flex w-max items-center">{[0,1,2,3].map((copy) => <div key={copy} className="flex items-center">{ticker.map((item) => <span key={item} className="mx-7 flex items-center gap-7 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[.22em] text-white/55 sm:text-[10px]">{item}<span className="text-[#d4b96b]">✦</span></span>)}</div>)}</div></div>

    <section id="products" className="px-6 py-24 sm:py-32"><div className="mx-auto max-w-7xl">
      <Reveal><SectionHeading eyebrow="What we offer" title="Finishes for considered spaces." copy="Discover panel styles and finish options for refreshing walls, ceilings and feature areas. Ask our team about available designs, specifications and installation support."/></Reveal>
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal delay={.06}><article className="image-card group relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#151a17]">
          <Image src={photos.installation} alt="PVC wall panel installation in a modern interior" fill sizes="(max-width:768px) 100vw,50vw" className="object-cover transition duration-700 group-hover:scale-[1.05]"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent"/>
          <div className="absolute bottom-0 p-8 sm:p-10"><p className="text-[9px] uppercase tracking-[.3em] text-[#e6d18c]">01 / Wall finishes</p><h3 className="mt-3 text-3xl font-bold">PVC wall panels</h3><p className="mt-3 max-w-md text-sm leading-6 text-white/70">Create clean feature walls and coordinated interior surfaces with a choice of tones and textures.</p></div>
        </article></Reveal>
        <Reveal delay={.16}><article className="image-card group relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#151a17]">
          <Image src={photos.lounge} alt="Modern lounge showcasing coordinated wall and ceiling finishes" fill sizes="(max-width:768px) 100vw,50vw" className="object-cover transition duration-700 group-hover:scale-[1.05]"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent"/>
          <div className="absolute bottom-0 p-8 sm:p-10"><p className="text-[9px] uppercase tracking-[.3em] text-[#e6d18c]">02 / Ceiling finishes</p><h3 className="mt-3 text-3xl font-bold">PVC ceiling panels</h3><p className="mt-3 max-w-md text-sm leading-6 text-white/70">Bring a refined finish to ceilings and pair panel designs with lighting and interior details.</p></div>
        </article></Reveal>
      </div>
    </div></section>

    <section id="projects" className="bg-[#111613] px-6 py-24 sm:py-32"><div className="mx-auto max-w-7xl">
      <Reveal><SectionHeading eyebrow="Ideas & applications" title="See the finish in context." copy="Explore how panel finishes can work across different spaces. Real installation footage and completed-project photography will make this gallery even richer."/></Reveal>
      <div className="grid gap-4 md:grid-cols-[1.15fr_.85fr]">
        <Reveal><div className="image-card relative min-h-[420px] overflow-hidden rounded-[2rem]"><Image src={photos.lounge} alt="Emerald and cream contemporary living room inspiration" fill sizes="(max-width:768px) 100vw,60vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"/><p className="absolute bottom-7 left-7 text-sm font-semibold tracking-wide">Living spaces</p></div></Reveal>
        <Reveal delay={.12}><div className="image-card relative min-h-[420px] overflow-hidden rounded-[2rem]"><Image src={photos.installation} alt="Installed wall panels in a finished interior" fill sizes="(max-width:768px) 100vw,40vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"/><p className="absolute bottom-7 left-7 text-sm font-semibold tracking-wide">Wall panel applications</p></div></Reveal>
      </div>
      <Reveal delay={.08}><a href={whatsapp} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#e6d18c] transition hover:gap-4">Ask to see more completed projects <MoveUpRight size={15}/></a></Reveal>
    </div></section>

    <section id="colours" className="px-6 py-24 sm:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <Reveal><SectionHeading eyebrow="Colour & texture catalogue" title="Find a finish that feels right." copy="Browse the numbered colour and texture samples supplied by Hundred Stars. Use the sample codes when asking our team about availability and product details."/><a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#d4b96b]/60 px-6 py-3 text-xs font-semibold text-[#e6d18c] transition hover:bg-[#e6d18c] hover:text-black">Ask about a colour <ArrowRight size={14}/></a></Reveal>
      <Reveal delay={.12}><div className="catalogue-frame overflow-hidden rounded-[2rem] border border-white/10 bg-white p-3 sm:p-5"><Image src={photos.catalogue} alt="Hundred Stars numbered PVC panel colour and texture sample catalogue, codes 001 to 044" width={360} height={1132} sizes="(max-width:1024px) 100vw,55vw" className="h-auto w-full rounded-xl object-contain"/></div></Reveal>
    </div></section>

    <section id="about" className="border-y border-white/10 bg-[#101411] px-6 py-24 sm:py-28"><div className="mx-auto max-w-7xl">
      <Reveal><SectionHeading eyebrow="Why Hundred Stars" title="A better finish starts with the right details." copy="We help customers explore PVC panel options and interior finishes for spaces that feel welcoming, practical and well considered."/></Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map(([Icon,title,copy],i)=><Reveal key={title} delay={i*.07}><motion.article whileHover={{y:-7,scale:1.015}} transition={{type:"spring",stiffness:280,damping:20}} className="h-full rounded-3xl border border-white/10 bg-white/[.035] p-7"><Icon className="mb-7 text-[#e6d18c]" size={27} strokeWidth={1.5}/><h3 className="text-lg font-bold">{title}</h3><p className="mt-3 text-xs leading-6 text-white/45">{copy}</p></motion.article></Reveal>)}</div>
      <Reveal delay={.12}><div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] text-white/40"><CheckCircle2 size={14} className="text-[#d4b96b]"/> Product specifications, suitability and availability are confirmed by our team for each enquiry.</div></Reveal>
    </div></section>

    <section id="contact" className="relative overflow-hidden px-6 py-28 text-center sm:py-36"><div className="contact-glow pointer-events-none absolute inset-0"/><Reveal className="relative mx-auto max-w-4xl"><p className="mb-5 text-[10px] uppercase tracking-[.35em] text-[#d4b96b]">Start your project</p><h2 className="text-5xl font-black leading-[.98] tracking-[-.06em] sm:text-7xl">Let's talk about<br/><span className="gold-text">your space.</span></h2><p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/50 sm:text-base">Tell us what you are planning, ask about the colour codes or request product information from the Hundred Stars team.</p><div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"><a href={whatsapp} target="_blank" rel="noreferrer" className="cta-primary inline-flex items-center gap-3 rounded-full bg-[#e6d18c] px-8 py-4 text-xs font-bold text-[#17150f]"><MessageCircle size={17}/> Chat on WhatsApp <ArrowRight size={15}/></a><a href="tel:+2347017906269" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-xs font-semibold text-white/75 transition hover:border-white"><Phone size={16}/> 0701 790 6269</a></div></Reveal></section>

    <footer className="border-t border-white/10 bg-black px-6 py-9"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#e8d48b] to-[#a47e2d] text-xs font-black text-black">HS</span><span className="text-xs font-semibold tracking-wide text-white/70">Hundred Stars Plastic Industry Ltd</span></div><p className="text-[10px] text-white/35">Proudly Nigerian 🇳🇬</p><p className="text-[10px] text-white/25">© {year} Hundred Stars. All rights reserved.</p></div></footer>
  </main>;
}
