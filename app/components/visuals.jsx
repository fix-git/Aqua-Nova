"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion, motion } from "motion/react";
import { createNoise3D } from "simplex-noise";
import { CardContainer, CardItem } from "./3d-card";
import { Marquee } from "./marquee";
import { NumberTicker } from "./number-ticker";
import SpotlightCard from "./SpotlightCard";
import { services, slugs, summaries } from "../content";
import {
  AirVent,
  GlassWater,
  Settings,
  Wrench,
  Droplets,
  Plus,
  Box,
  Pause,
  Play,
} from "lucide-react";

const icons = [GlassWater, Droplets, AirVent, Settings, Wrench];
export function Photo({ index }) {
  return (
    <div className="crop" aria-hidden>
      <div
        className="photo parallax"
        style={{
          backgroundPosition:
            (index % 3) * 50 + "% " + Math.floor(index / 3) * 100 + "%",
        }}
      />
    </div>
  );
}

// Aceternity Wavy Background, constrained to its panel and paused off screen.
export function WavyBackground() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const noise = createNoise3D();
    let frame;
    function draw(time) {
      ctx.clearRect(0, 0, 900, 450);
      for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "rgba(246,130,31,.32)";
        for (let x = 0; x <= 900; x += 4)
          ctx.lineTo(
            x,
            225 + noise(x / 600, 0.03 * i, time * 0.00012) * 185 + i * 2,
          );
        ctx.stroke();
      }
      if (!reduce) frame = requestAnimationFrame(draw);
    }
    const obs = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    obs.observe(canvas);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduce]);
  return (
    <canvas aria-hidden ref={ref} width={900} height={450} className="waves" />
  );
}

// Hover.dev Spotlight Button adapted to a focusable link.
export function SpotlightLink({ href, children }) {
  return (
    <a
      className="pill spot"
      href={href}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", e.clientX - r.left + "px");
      }}
    >
      {children}
    </a>
  );
}
export function GalleryLinks() {
  return (
    <div className="strip" aria-label="تخصصات أكوا نوفا">
      {services.map(([title], i) => {
        const Icon = icons[i];
        return (
          <a key={title} href={"/services/" + slugs[i] + "/"}>
            <Icon strokeWidth={1.7} />
            {title}
          </a>
        );
      })}
    </div>
  );
}
export function HeroArt() {
  const reduce = useReducedMotion();
  const [paused, pause] = useState(false);
  const stop = paused || reduce;
  return (
    <div className="art">
      <div className="sunDisc" />
      {["air", "water"].map((type, i) => (
        <div key={type} className={"product " + type}>
          <motion.img
            alt={i ? "فلتر مياه منزلي" : "تكييف جداري"}
            width="1100"
            height="1100"
            fetchPriority="high"
            src={"/" + type + ".webp"}
            initial={false}
            animate={
              stop
                ? { y: 0, rotate: 0 }
                : { y: [0, i ? -9 : 9, 0], rotate: [0, i ? 1.6 : -1.6, 0] }
            }
            transition={
              stop
                ? { duration: 0 }
                : { repeat: Infinity, duration: 5 + i, ease: "easeInOut" }
            }
          />
          <a
            className="point"
            aria-label={i ? "استكشف فلتر المياه" : "استكشف التكييف"}
            href={"/studio/?model=" + type}
          >
            <Plus size={20} />
            <span>{i ? "فلتر المياه" : "التكييف"}</span>
          </a>
        </div>
      ))}
      <button
        className="symbol pause motion-reduce:hidden"
        aria-label={paused ? "تشغيل الحركة" : "إيقاف الحركة"}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
export function Cards({ list = [0, 1, 2, 3, 4] }) {
  return (
    <div className="cards">
      {list.map((i) => (
        <div key={i} data-rise>
          <CardContainer className="card3d">
            <a className="service" href={"/services/" + slugs[i] + "/"}>
              <CardItem translateZ={12} className="cover">
                <Photo index={i} />
              </CardItem>
              <CardItem translateZ={30} className="service-body">
                <h3>{services[i][0]}</h3>
                <p>{summaries[i]}</p>
              </CardItem>
            </a>
          </CardContainer>
        </div>
      ))}
    </div>
  );
}
export function Steps({ items }) {
  return (
    <div className="steps">
      {items.map(([heading, body]) => (
        <div key={heading} data-rise>
          <SpotlightCard
            spotlightColor="#ff8b29"
            className="step"
            intensity={0.24}
          >
            <h3>{heading}</h3>
            <p>{body}</p>
          </SpotlightCard>
        </div>
      ))}
    </div>
  );
}
export function StudioPromo() {
  return (
    <section className="promo wrap" data-rise>
      <WavyBackground />
      <div className="relative">
        <h2>شوف الجهاز من جوّه</h2>
        <p>
          لفّ النموذج، وافصل الأجزاء عشان تعرف دور كل جزء في الفلتر أو التكييف.
        </p>
        <SpotlightLink href="/studio/">
          <Box size={21} />
          افتح المعرض التفاعلي
        </SpotlightLink>
      </div>
      <div className="dial" dir="ltr" aria-hidden>
        <NumberTicker value={360} />°
      </div>
    </section>
  );
}
export function ServiceMarquee() {
  return (
    <Marquee
      className="marquee"
      dir="ltr"
      pauseOnHover
      repeat={3}
      aria-hidden="true"
    >
      {services.map(([name], i) => {
        const Icon = icons[i];
        return (
          <span key={i} dir="rtl">
            <Icon />
            {name}
          </span>
        );
      })}
    </Marquee>
  );
}
