"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  Moon,
  Sun,
  Headphones,
  Menu,
  ArrowUpLeft,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  AirVent,
  GlassWater,
  Droplets,
  Settings,
  Wrench,
  MapPin,
} from "lucide-react";
import { GuideButton, GuideProvider, Panel } from "./guide";
import { Photo } from "./components/visuals";
import { MotionConfig } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealLink } from "./ui";
import Magnet from "./components/Magnet";
import { services, slugs } from "./content";

const nav = [
  ["/", "الرئيسية"],
  ["/services/", "خدماتنا"],
  ["/studio/", "المعرض التفاعلي"],
  ["/about/", "من نحن"],
  ["/faq/", "أسئلة شائعة"],
];
function Brand({ inverse = false }) {
  return (
    <a className="brand flex items-center gap-3" href="/">
      {(inverse ? ["light"] : ["dark", "light"]).map((c) => (
        <img
          key={c}
          className={inverse ? "" : "mark-" + c}
          src={"/mark-" + c + ".svg"}
          width={56}
          height={35}
          alt=""
        />
      ))}
      <span>
        أكوا نوفا<small dir="ltr">AQUA NOVA</small>
      </span>
    </a>
  );
}

export function Frame({ children }) {
  const path = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      gsap.utils.toArray("[data-rise]").forEach((el) =>
        gsap.from(el, {
          y: 34,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        }),
      );
      gsap.utils.toArray(".parallax").forEach((el) =>
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentNode,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        ),
      );
    });
    return () => media.revert();
  }, [path]);
  return (
    <MotionConfig reducedMotion="user">
      <GuideProvider>
        <Masthead path={path} />
        <main>{children}</main>
        <Footer />
      </GuideProvider>
    </MotionConfig>
  );
}

const serviceIcons = [GlassWater, Droplets, AirVent, Settings, Wrench];
function ServiceLinks({ preview }) {
  return (
    <div className="serviceLinks">
      {services.map(([title], i) => {
        const Icon = serviceIcons[i];
        return (
          <a
            key={title}
            href={"/services/" + slugs[i] + "/"}
            onPointerEnter={() => preview?.(i)}
            onFocus={() => preview?.(i)}
          >
            <Icon size={20} />
            {title}
            <ChevronLeft size={16} />
          </a>
        );
      })}
      <a className="seeAll" href="/services/">
        كل الخدمات <ArrowUpLeft size={17} />
      </a>
    </div>
  );
}
function ServiceMenu({ current }) {
  const [open, toggle] = useState(false);
  const [index, preview] = useState(0);
  const menu = useRef(null),
    trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (e) => {
      if (!menu.current?.contains(e.target)) toggle(false);
    };
    const escape = (e) => {
      if (e.key === "Escape") {
        toggle(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div ref={menu}>
      <button
        className="servicesToggle"
        data-current={current}
        ref={trigger}
        aria-expanded={open}
        aria-controls="catalog"
        onClick={() => toggle(!open)}
      >
        خدماتنا <ChevronDown size={16} />
      </button>
      {open && (
        <div id="catalog" className="catalog">
          <ServiceLinks preview={preview} />
          <div key={index} className="catalogImage" aria-hidden="true">
            <Photo index={index} />
            <strong>{services[index][1]}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
function Theme() {
  const toggleTheme = () => {
    const root = document.documentElement;
    root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("nova-mode", root.dataset.mode);
    } catch {}
  };
  return (
    <button className="symbol mode" onClick={toggleTheme}>
      <Moon className="mark-dark" />
      <Sun className="mark-light" />
      <span className="sr-only mark-dark">الوضع الداكن</span>
      <span className="sr-only mark-light">الوضع الفاتح</span>
    </button>
  );
}
function Masthead({ path }) {
  const [drawer, show] = useState(false);
  const current = (url) =>
    (url === "/" ? path === "/" : path.startsWith(url.slice(0, -1)))
      ? "page"
      : undefined;
  useEffect(() => {
    const media = matchMedia("(min-width: 991px)");
    const close = () => show(false);
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);
  return (
    <header className="mast">
      <div className="mastBar">
        <Brand />
        <nav aria-label="التنقل الرئيسي">
          {nav.map(([url, label]) =>
            url === "/services/" ? (
              <ServiceMenu key={url} current={current(url)} />
            ) : (
              <RevealLink key={url} href={url} aria-current={current(url)}>
                {label}
              </RevealLink>
            ),
          )}
        </nav>
        <div className="tools">
          <Theme />
          <Magnet padding={12} maxOffset={3} magnetStrength={10}>
            <a
              className="talk"
              aria-current={current("/contact/")}
              href="/contact/"
            >
              <Headphones size={19} />
              تواصل معنا
            </a>
          </Magnet>
          <button
            className="drawerButton"
            aria-haspopup="dialog"
            aria-expanded={drawer}
            aria-label="القائمة"
            onClick={() => show(true)}
          >
            <Menu />
          </button>
        </div>
      </div>
      {drawer && (
        <Panel name="القائمة" className="drawer" close={() => show(false)}>
          <nav aria-label="صفحات الموقع">
            {nav.map(([url, label]) =>
              url === "/services/" ? (
                <details key={url} open={!!current(url)}>
                  <summary>
                    {label}
                    <ChevronDown size={19} />
                  </summary>
                  <ServiceLinks />
                </details>
              ) : (
                <a key={url} aria-current={current(url)} href={url}>
                  {label}
                  <ChevronLeft size={18} />
                </a>
              ),
            )}
            <a href="/contact/">
              تواصل معنا
              <Headphones size={19} />
            </a>
          </nav>
          <div className="drawerMode">
            مظهر الموقع
            <Theme />
          </div>
        </Panel>
      )}
    </header>
  );
}
function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="footGrid">
          <div className="signature">
            <Brand inverse />
            <p>
              شركة مصرية لأنظمة تنقية المياه والتكييف، من اختيار الجهاز لحد
              التركيب والصيانة.
            </p>
            <span>
              <MapPin size={16} /> القاهرة، مصر
            </span>
          </div>
          <div className="footList">
            <h3>خدماتنا</h3>
            {services.map(([title], i) => (
              <a key={title} href={"/services/" + slugs[i] + "/"}>
                {title}
              </a>
            ))}
          </div>
          <div className="footList">
            <h3>اكتشف أكوا نوفا</h3>
            {nav.slice(1).map(([url, label]) => (
              <a href={url} key={url}>
                {url === "/services/" ? "كل الخدمات" : label}
              </a>
            ))}
            <a href="/contact/">تواصل معنا</a>
          </div>
          <div className="footGuide">
            <svg
              viewBox="0 0 360 170"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              {Array.from({ length: 24 }, (_, i) => (
                <path
                  key={i}
                  d={`M-8 ${55 + i * 5} Q 70 ${15 + i * 8} 175 ${115 + i * 2} T 390 ${6 + i * 5}`}
                />
              ))}
            </svg>
            <h3>محتار تختار إيه؟</h3>
            <p>جاوب على سؤالين عشان نرشّح لك الخدمة المناسبة.</p>
            <GuideButton />
          </div>
        </div>
        <div className="baseLine">
          <small>© {new Date().getFullYear()} أكوا نوفا</small>
          <span aria-hidden="true" dir="ltr">
            AQUA NOVA
          </span>
          <button
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
              document
                .querySelector("header .brand")
                ?.focus({ preventScroll: true });
            }}
          >
            للأعلى
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
