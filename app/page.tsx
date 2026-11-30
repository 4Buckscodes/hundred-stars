"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight, Droplets, ShieldCheck, RefreshCw, Zap, Heart, House, Menu, X, Phone, MessageCircle, Sparkles, MoveHorizontal } from "lucide-react";

const WA = "https://wa.me/2347017906269?text=Hello%20Hundred%20Stars%2C%20I%27m%20interested%20in%20your%20PVC%20panels.";
const photos = {
  living: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
  bedroom: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
  office: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
  hotel: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85",
  restaurant: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
  church: "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=1400&q=85"
};
const colors = [
  ["#1a1a1a","Midnight Black"],["#2d2d2d","Charcoal"],["#4a4a4a","Slate Gray"],["#8B7355","Warm Wood"],
  ["#C9A84C","Royal Gold"],["#D4C5A9","Cream Marble"],["#F5F0E8","Ivory White"],["#E8E0D0","Sand Beige"],
  ["#3D5A40","Forest Green"],["#1B3A5C","Deep Navy"],["#6B3A3A","Burgundy"],["#F0E6D3","Pearl"]
];
const benefits = [
  {title:"Water-resistant",text:"Designed to handle everyday moisture and humidity while keeping your walls looking refined.",icon:Droplets,tone:"text-sky-300",bg:"bg-sky-400/10"},
  {title:"Termite-resistant",text:"A practical alternative to traditional wood finishes, with no wood for termites to attack.",icon:ShieldCheck,tone:"text-emerald-300",bg:"bg-emerald-400/10"},
  {title:"Scratch-resistant",text:"A durable finish made for the everyday movement of busy homes and commercial spaces.",icon:RefreshCw,tone:"text-violet-300",bg:"bg-violet-400/10"},
  {title:"Easy installation",text:"Refresh a room with a panel system designed for a neat and efficient installation process.",icon:Zap,tone:"text-amber-300",bg:"bg-amber-400/10"},
  {title:"Beautiful designs",text:"Explore finishes inspired by marble, wood grain and timeless solid colours.",icon:Heart,tone:"text-rose-300",bg:"bg-rose-400/10"},
  {title:"Made for every space",text:"Bring a considered finish to homes, offices, hotels, restaurants and more.",icon:House,tone:"text-cyan-300",bg:"bg-cyan-400/10"}
];
const spaces = [
  {name:"Living Room",desc:"Where family gathers in elegance",image:photos.living},
  {name:"Bedroom",desc:"Your private sanctuary, elevated",image:photos.bedroom},
  {name:"Office",desc:"Professional spaces that impress",image:photos.office},
  {name:"Hotel & Hospitality",desc:"First impressions that stay with guests",image:photos.hotel},
  {name:"Restaurant",desc:"An atmosphere worth returning to",image:photos.restaurant},
  {name:"Church & Worship",desc:"Beautiful spaces for meaningful moments",image:photos.church}
];
const reveal = {hidden:{opacity:0,y:34},show:{opacity:1,y:0,transition:{duration:.75,ease:[.16,1,.3,1] as const}}};

function Particles() {
  const particles = useMemo(()=>Array.from({length:34},(_,i)=>({left:(i*37)%100,delay:(i*1.71)%15,duration:12+(i%9)*1.8,size:1+(i%3)})),[]);
  return <div className="absolute inset-0 overflow-hidden pointer-events-none">{particles.map((p,i)=><span key={i} className="particle" style={{left:p.left+"%",animationDelay:p.delay+"s",animationDuration:p.duration+"s",width:p.size,height:p.size}}/>)}</div>;
}

function Navbar() {
  const [open,setOpen]=useState(false);
  const links=[["Transform","#transform"],["Benefits","#benefits"],["Colours","#colors"],["Spaces","#spaces"]];
  return <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-black/70 backdrop-blur-2xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
      <a href="#home" className="flex items-center gap-3" aria-label="Hundred Stars home">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#e8d48b] to-[#a47e2d] text-sm font-black text-black shadow-lg shadow-amber-900/20">HS</span>
        <span className="hidden text-sm font-semibold tracking-tight text-white/90 sm:block">HUNDRED STARS</span>
      </a>
      <div className="hidden items-center gap-8 md:flex">{links.map(([label,href])=><a key={href} href={href} className="text-[10px] font-semibold uppercase tracking-[.2em] text-white/45 transition hover:text-white">{label}</a>)}
        <a href="#contact" className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black transition hover:bg-[#e8d48b]">Get Started <ArrowRight className="ml-1 inline h-3.5 w-3.5"/></a>
      </div>
      <button onClick={()=>setOpen(!open)} className="rounded-full border border-white/15 p-2 text-white md:hidden" aria-label={open?"Close menu":"Open menu"}>{open?<X size={19}/>:<Menu size={19}/>}</button>
    </div>
    {open&&<div className="border-t border-white/10 bg-black px-6 py-5 md:hidden">{links.map(([label,href])=><a key={href} onClick={()=>setOpen(false)} href={href} className="block border-b border-white/10 py-3 text-xs uppercase tracking-widest text-white/70">{label}</a>)}<a onClick={()=>setOpen(false)} href="#contact" className="mt-4 inline-block rounded-full bg-white px-5 py-3 text-xs font-bold text-black">Get Started</a></div>}
  </nav>;
}

function BeforeAfter() {
  const [position,setPosition]=useState(52);
  const update=(e:React.PointerEvent<HTMLDivElement>)=>{const r=e.currentTarget.getBoundingClientRect();setPosition(Math.min(96,Math.max(4,((e.clientX-r.left)/r.width)*100)));};
  return <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 gold-glow select-none" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);update(e);}} onPointerMove={e=>{if(e.buttons===1)update(e);}} role="group" aria-label="Drag to compare before and after room finishes">
    <div className="room-before absolute inset-0 flex items-center justify-center"><div className="text-center"><div className="mx-auto mb-4 grid h-24 w-24 place-items-center rounded-2xl border border-white/10 bg-white/5"><House className="h-12 w-12 text-white/25"/></div><p className="text-[10px] font-semibold uppercase tracking-[.25em] text-white/35">A space ready for a refresh</p></div></div>
    <div className="room-after absolute inset-0 overflow-hidden" style={{clipPath:`inset(0 0 0 ${position}%)`}}><Image src={photos.living} alt="Elegant finished living room" fill sizes="(max-width: 768px) 100vw, 1100px" className="object-cover"/><div className="absolute inset-0 bg-black/10"/><span className="absolute right-6 top-6 rounded-full bg-black/45 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-white backdrop-blur">After</span></div>
    <span className="absolute left-6 top-6 rounded-full bg-black/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-white/80 backdrop-blur">Before</span>
    <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/55 px-4 py-2 text-[10px] tracking-widest text-white/75 backdrop-blur"><MoveHorizontal size={13}/> DRAG TO COMPARE</div>
    <div className="absolute bottom-0 top-0 w-[2px] bg-white shadow-xl" style={{left:position+"%"}}><div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-black/10 bg-white text-black shadow-xl"><ChevronLeft size={16}/><ChevronRight size={16} className="-mt-4 ml-3"/></div></div>
  </div>;
}

export default function Home() {
  const [selected,setSelected]=useState(5);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>80);window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn);},[]);
  return <main id="home" className="overflow-hidden bg-[#080808]">
    <Navbar/>
    <section className="hero-glow relative flex min-h-[92svh] items-center justify-center overflow-hidden px-6 pb-20 pt-32 sm:min-h-screen"><Particles/>
      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.div initial="hidden" animate="show" variants={reveal}><span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-[9px] font-semibold uppercase tracking-[.28em] text-white/55"><Sparkles size={12} className="text-[#c9a84c]"/> Premium PVC Panels</span></motion.div>
        <motion.h1 initial="hidden" animate="show" transition={{delay:.12}} variants={reveal} className="mt-9 text-6xl font-black leading-[.91] tracking-[-.075em] sm:text-8xl md:text-[clamp(6rem,12vw,10.5rem)]">Your Space.<br/><span className="gold-text">Reimagined.</span></motion.h1>
        <motion.p initial="hidden" animate="show" transition={{delay:.24}} variants={reveal} className="mx-auto mt-8 max-w-xl text-base font-light leading-8 text-white/45 sm:text-xl">Walls that breathe elegance. Ceilings that command attention.</motion.p>
        <motion.div initial="hidden" animate="show" transition={{delay:.36}} variants={reveal} className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row"><a href="#transform" className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-xs font-bold text-black transition hover:bg-[#e8d48b]">See the transformation <ArrowRight size={16} className="transition group-hover:translate-x-1"/></a><a href="#spaces" className="rounded-full border border-white/15 px-8 py-4 text-xs font-semibold text-white/65 transition hover:border-white/40 hover:text-white">Explore spaces</a></motion.div>
      </div>
      <a href="#transform" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[.3em] text-white/30"><span>Scroll to explore</span><ArrowDown size={15} className="animate-bounce"/></a>
    </section>

    <div className="overflow-hidden border-y border-white/[.07] bg-black py-6"><div className="marquee flex w-max items-center whitespace-nowrap">{Array.from({length:2},(_,j)=><div key={j} className="flex items-center">{["WATER-RESISTANT","TERMITE-RESISTANT","SCRATCH-RESISTANT","EASY INSTALLATION","MADE IN NIGERIA"].map(t=><span key={t} className="mx-7 flex items-center gap-8 text-2xl font-black tracking-tight text-white/15 sm:text-3xl">{t}<span className="text-sm text-[#c9a84c]/60">✦</span></span>)}</div>)}</div></div>

    <section id="transform" className="px-6 py-24 sm:py-32"><div className="mx-auto max-w-6xl"><motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} className="mb-14 text-center"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.35em] text-[#c9a84c]/75">The difference</p><h2 className="text-5xl font-black tracking-[-.06em] sm:text-7xl">Before & After</h2><p className="mt-4 text-sm font-light text-white/35 sm:text-base">A fresh finish can change the feeling of a room.</p></motion.div><motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><BeforeAfter/></motion.div></div></section>

    <section id="benefits" className="bg-gradient-to-b from-black to-[#10100e] px-6 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} className="mb-14 text-center"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.35em] text-[#c9a84c]/75">Why Hundred Stars</p><h2 className="text-5xl font-black tracking-[-.06em] sm:text-7xl">Beauty meets function.</h2></motion.div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{benefits.map((b,i)=><motion.article key={b.title} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={{hidden:{opacity:0,y:28},show:{opacity:1,y:0,transition:{delay:(i%3)*.08,duration:.6}}}} className="glass group rounded-3xl p-7 transition duration-500 hover:-translate-y-1 hover:bg-white/[.06] sm:p-8"><div className={`mb-7 grid h-14 w-14 place-items-center rounded-2xl ${b.bg} ${b.tone} transition duration-500 group-hover:scale-110`}><b.icon size={26} strokeWidth={1.5}/></div><h3 className="text-xl font-bold text-white/90">{b.title}</h3><p className="mt-3 text-sm leading-7 text-white/40">{b.text}</p></motion.article>)}</div></div></section>

    <section id="colors" className="bg-[#0c0c0b] px-6 py-24 sm:py-32"><div className="mx-auto max-w-6xl"><motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} className="mb-12 text-center"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.35em] text-[#c9a84c]/75">Your palette</p><h2 className="text-5xl font-black tracking-[-.06em] sm:text-7xl">Choose your mood.</h2><p className="mt-4 text-sm text-white/35">Explore a palette of finishes and tones.</p></motion.div>
      <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} className="relative mb-12 flex aspect-[16/7] min-h-[230px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 gold-glow" style={{background:`linear-gradient(135deg,${colors[selected][0]}55,${colors[selected][0]}aa,#101010)`}}><div className="absolute inset-0 opacity-25" style={{backgroundImage:"linear-gradient(90deg,transparent 49.8%,rgba(255,255,255,.2) 50%,transparent 50.2%),linear-gradient(0deg,transparent 49.8%,rgba(255,255,255,.15) 50%,transparent 50.2%)",backgroundSize:"100px 100px"}}/><div className="relative text-center"><div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur"><Sparkles size={30} className="text-white/65"/></div><p className="text-xs uppercase tracking-[.25em] text-white/55">Selected finish</p><h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">{colors[selected][1]}</h3></div></motion.div>
      <div className="flex flex-wrap justify-center gap-4">{colors.map(([hex,name],i)=><button key={name} onClick={()=>setSelected(i)} aria-label={name} aria-pressed={selected===i} title={name} className="swatch h-10 w-10 rounded-full border border-white/20 sm:h-12 sm:w-12" style={{backgroundColor:hex}}/>)}</div><p className="mt-6 text-center text-xs text-white/30">Tap a colour to preview its tone.</p>
    </div></section>

    <section id="spaces" className="bg-black py-24 sm:py-32"><div className="mb-12 px-6"><div className="mx-auto max-w-7xl"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.35em] text-[#c9a84c]/75">Every space</p><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><h2 className="text-5xl font-black tracking-[-.06em] sm:text-7xl">One solution.</h2><p className="max-w-sm text-sm leading-6 text-white/35">Thoughtful finishes for the places where life and business happen.</p></div></div></div>
      <div className="horizontal-scroll flex gap-5 overflow-x-auto px-6 pb-5">{spaces.map((s,i)=><article key={s.name} className="image-zoom group relative h-[420px] w-[82vw] max-w-[570px] flex-shrink-0 overflow-hidden rounded-3xl border border-white/10 sm:h-[500px]"><Image src={s.image} alt={s.name+" interior"} fill sizes="(max-width: 640px) 82vw, 570px" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/5"/><div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9"><span className="text-[10px] font-semibold tracking-[.3em] text-[#e0c77c]">0{i+1}</span><h3 className="mt-2 text-3xl font-bold">{s.name}</h3><p className="mt-2 text-sm text-white/55">{s.desc}</p></div><div className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/25 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><ArrowRight size={18}/></div></article>)}</div>
    </section>

    <section className="border-y border-white/[.07] bg-[#0d0d0c] px-6 py-20 sm:py-28"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 text-center md:grid-cols-4">{[["500+","Project ambition"],["12","Colour inspirations"],["Quality","Focused finish"],["100%","Proudly Nigerian"]].map(([n,l],i)=><motion.div key={l} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}><div className={`text-4xl font-black tracking-tight sm:text-6xl ${i===1||i===3?"text-[#c9a84c]":"text-white/90"}`}>{n}</div><p className="mt-3 text-[10px] tracking-wider text-white/35 sm:text-xs">{l}</p></motion.div>)}</div><p className="mx-auto mt-8 max-w-2xl text-center text-[10px] leading-5 text-white/20">Product performance, warranty terms and completed-project figures should be confirmed with Hundred Stars before publication.</p></section>

    <section id="contact" className="relative overflow-hidden bg-black px-6 py-28 sm:py-40"><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(201,168,76,.11),transparent_55%)]"/><div className="relative mx-auto max-w-4xl text-center"><div className="mx-auto mb-9 grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-[#e8d48b] to-[#a47e2d] text-black shadow-[0_0_70px_rgba(201,168,76,.18)]"><Phone size={32}/></div><p className="mb-5 text-[10px] font-semibold uppercase tracking-[.35em] text-[#c9a84c]/75">Let's create something beautiful</p><h2 className="text-5xl font-black leading-[.98] tracking-[-.065em] sm:text-8xl">Transform<br/><span className="gold-text">your space today.</span></h2><p className="mx-auto mt-7 max-w-lg text-base font-light leading-7 text-white/40">Talk to our team about your space, explore available finishes and take the first step towards a fresh new look.</p><div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row"><a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-white px-9 py-5 text-sm font-bold text-black transition hover:bg-[#e8d48b]"><MessageCircle size={19}/> WhatsApp us <ArrowRight size={16}/></a><a href="tel:+2347017906269" className="inline-flex items-center gap-3 rounded-full border border-white/15 px-9 py-5 text-sm text-white/65 transition hover:border-white/40 hover:text-white"><Phone size={17}/> 0701 790 6269</a></div></div></section>

    <footer className="border-t border-white/[.07] bg-black px-6 py-10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#e8d48b] to-[#a47e2d] text-xs font-black text-black">HS</span><div><p className="text-xs font-semibold text-white/65">Hundred Stars Plastic Industry Ltd</p><p className="mt-1 text-[10px] text-white/25">Walls that breathe elegance.</p></div></div><div className="flex items-center gap-2 text-[10px] text-white/25"><span>Proudly manufactured in</span><span className="text-base">🇳🇬</span><span>Nigeria</span></div><p className="text-[10px] text-white/20">© {new Date().getFullYear()} Hundred Stars. All rights reserved.</p></div></footer>
  </main>;
}