"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun, Headphones, X, Menu } from "lucide-react";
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
function Brand() {
  return (
    <a className="brand flex items-center gap-3" href="/">
      {["dark", "light"].map((c) => (
        <img
          key={c}
          className={"mark-" + c}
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
  const [menu, setMenu] = useState(false);
  const menuButton = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      gsap.utils
        .toArray("[data-rise]")
        .forEach((el) =>
          gsap.from(el, {
            y: 34,
            duration: 0.72,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
          }),
        );
      gsap.utils
        .toArray(".parallax")
        .forEach((el) =>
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
    const close = (e) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => {
      media.revert();
      window.removeEventListener("keydown", close);
    };
  }, [path]);
  const toggleTheme = () => {
    const root = document.documentElement;
    root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("nova-mode", root.dataset.mode);
    } catch {}
  };
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <div className="wrap flex items-center justify-between">
          <Brand />
          <nav id="navigation" className={menu ? "open" : ""}>
            {nav.map(([url, label]) => (
              <RevealLink
                key={url}
                href={url}
                aria-current={
                  (
                    url === "/"
                      ? path === "/"
                      : path.startsWith(url.slice(0, -1))
                  )
                    ? "page"
                    : undefined
                }
              >
                {label}
              </RevealLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button className="symbol mode" onClick={toggleTheme}>
              <Moon className="mark-dark" />
              <Sun className="mark-light" />
              <span className="sr-only mark-dark">الوضع الداكن</span>
              <span className="sr-only mark-light">الوضع الفاتح</span>
            </button>
            <Magnet padding={20} maxOffset={4} magnetStrength={9}>
              <a className="pill contact" href="/contact/">
                <Headphones size={19} />
                تواصل معنا
              </a>
            </Magnet>
            <button
              ref={menuButton}
              className="menu"
              aria-label="القائمة"
              aria-expanded={menu}
              aria-controls="navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main onClick={() => setMenu(false)}>{children}</main>
      <footer>
        <div className="wrap">
          <Brand />
          <div className="links">
            {services.map(([title], i) => (
              <a key={title} href={"/services/" + slugs[i] + "/"}>
                {title}
              </a>
            ))}
          </div>
          <a href="/contact/">تواصل معنا</a>
        </div>
      </footer>
    </MotionConfig>
  );
}
