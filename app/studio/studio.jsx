"use client";
import { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import {
  RotateCw,
  RotateCcw,
  RefreshCw,
  Pause,
  Play,
  Expand,
  Minimize2,
  Layers,
  Box,
  ScanSearch,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
} from "lucide-react";
import { ShimmerButton } from "../ui";
import { models } from "../content";
import "./studio.css";

const modes = [
  ["whole", "الجهاز كامل", Box],
  ["split", "تفكيك", Layers],
  ["focus", "جزء مكبّر", ScanSearch],
];
function Control({ label, children, ...rest }) {
  return (
    <button aria-label={label} title={label} className="symbol" {...rest}>
      {children}
    </button>
  );
}
function Viewer({ air, part, mode, change, select }) {
  const ref = useRef(null),
    api = useRef(null),
    state = useRef({});
  const reduce = useReducedMotion();
  const [auto, spin] = useState(true);
  const [angle, turn] = useState(0);
  const [failed, fail] = useState(false);
  const [ready, setReady] = useState(false);
  const [wide, setWide] = useState(false);
  const [zoom, setZoom] = useState(1);
  const items = models[Number(air)];
  const reset = () => {
    turn(0);
    setZoom(1);
    spin(false);
    api.current?.reset();
  };
  useEffect(() => {
    setZoom(1);
    if (mode !== "whole") reset();
  }, [mode, part]);
  useEffect(() => {
    state.current = {
      mode,
      part,
      angle,
      zoom: wide ? zoom : 1,
      auto: auto && !reduce,
      reduce,
    };
  }, [part, mode, auto, angle, reduce, zoom, wide]);
  useEffect(() => {
    let active = true;
    import("./renderer")
      .then(({ mount }) => {
        if (!active) return;
        api.current = mount(
          ref.current,
          air,
          state,
          () => spin(false),
          () => {
            api.current?.dispose();
            api.current = null;
            setWide(false);
            fail(true);
          },
          (picked) => {
            spin(false);
            select(picked);
            change(state.current.mode === "focus" ? "split" : "focus");
          },
        );
        setReady(true);
      })
      .catch(() => {
        if (!active) return;
        setWide(false);
        fail(true);
      });
    return () => {
      active = false;
      api.current?.dispose();
      api.current = null;
    };
  }, [air]);
  useEffect(() => {
    if (!wide) {
      setZoom(1);
      return;
    }
    const hidden = [
      ...document.querySelectorAll(
        "header,footer,.lab .support,.lab .explanation,.lab .note",
      ),
    ];
    hidden.forEach((el) => (el.inert = true));
    const esc = (e) => {
      if (e.key === "Escape") setWide(false);
    };
    window.addEventListener("keydown", esc);
    return () => {
      hidden.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", esc);
    };
  }, [wide]);
  function rotate(d) {
    spin(false);
    turn((a) => a + d);
  }
  return (
    <div
      className={"viewer" + (wide ? " wide" : "")}
      role={wide ? "dialog" : "region"}
      aria-label="معاينة الجهاز"
      aria-modal={wide || undefined}
    >
      {!failed && (
        <div className="modes">
          {modes.map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => change(id)}
              aria-pressed={mode === id}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        ref={ref}
        className="stage"
        role="img"
        aria-label={
          (air ? "الوحدة الداخلية للتكييف" : "فلتر مياه بخمس مراحل") +
          (mode === "focus" ? "، " + items[part][0] : "")
        }
      >
        {(!ready || failed) && (
          <img alt="" src={air ? "/air.webp" : "/water.webp"} />
        )}
      </div>
      {failed ? (
        <p>
          العرض التفاعلي غير متاح حاليًا. يمكنك مراجعة شرح المكونات أسفل الصورة.
        </p>
      ) : (
        <>
          {mode !== "whole" && (
            <div className="part-stepper">
              <Control
                label="الجزء السابق"
                onClick={() => select((part + items.length - 1) % items.length)}
              >
                <ChevronRight />
              </Control>
              <strong aria-live="polite">{items[part][0]}</strong>
              <Control
                label="الجزء التالي"
                onClick={() => select((part + 1) % items.length)}
              >
                <ChevronLeft />
              </Control>
            </div>
          )}
          {!wide && mode === "focus" && (
            <p className="mobileDescription">{items[part][1]}</p>
          )}
          {wide && (
            <label className="zoom">
              <span>التكبير</span>
              <input
                type="range"
                dir="ltr"
                min="1"
                max="3"
                step="0.1"
                value={zoom}
                onChange={(e) => {
                  spin(false);
                  setZoom(Number(e.target.value));
                }}
              />
              <output dir="ltr">{zoom.toFixed(1)}×</output>
            </label>
          )}
          <div className="viewer-controls">
            <Control label="تدوير يمينًا" onClick={() => rotate(0.42)}>
              <RotateCw />
            </Control>
            {!reduce && (
              <Control
                label={auto ? "إيقاف الدوران" : "تشغيل الدوران"}
                onClick={() => spin(!auto)}
              >
                {auto ? <Pause /> : <Play />}
              </Control>
            )}
            <Control label="تدوير يسارًا" onClick={() => rotate(-0.42)}>
              <RotateCcw />
            </Control>
            <Control label="إعادة المنظور" onClick={reset}>
              <RefreshCw />
            </Control>
            <Control
              label={wide ? "تصغير المعاينة" : "تكبير المعاينة"}
              aria-pressed={wide}
              onClick={() => setWide(!wide)}
            >
              {wide ? <Minimize2 /> : <Expand />}
            </Control>
          </div>
          <p>
            {wide && zoom > 1
              ? "اسحب لتحريك الجزء المكبّر. أعد المنظور لرؤية الجهاز كاملًا."
              : wide && mode !== "whole"
                ? items[part][1]
                : mode === "focus"
                  ? "اسحب للتدوير أو اضغط على الجزء للرجوع لكل المكوّنات"
                  : "اسحب للتدوير أو اضغط على أي جزء لفحصه"}
          </p>
        </>
      )}
    </div>
  );
}
export default function Studio() {
  const [air, setAir] = useState(false);
  const [mode, change] = useState("whole");
  const [part, choose] = useState(0);
  const [collapsed, collapse] = useState(false);
  const grid = useRef(null);
  useEffect(
    () => setAir(new URLSearchParams(location.search).get("model") === "air"),
    [],
  );
  const items = models[Number(air)];
  function switchTo(value) {
    collapse(false);
    setAir(value);
    change("whole");
    choose(0);
    history.replaceState(null, "", "?model=" + (value ? "air" : "water"));
  }
  function inspect(i) {
    choose(i);
    change("focus");
    if (matchMedia("(max-width: 820px)").matches)
      grid.current.scrollIntoView({ block: "start" });
  }
  return (
    <div className="wrap section lab">
      <div className="support">
        <h1>المعرض التفاعلي</h1>
        <div className="switcher">
          {["فلتر المياه", "التكييف"].map((name, i) => (
            <button
              key={i}
              aria-pressed={air === !!i}
              onClick={() => switchTo(!!i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="labgrid" ref={grid}>
        <Viewer
          key={String(air)}
          air={air}
          part={part}
          mode={mode}
          change={(m) => {
            collapse(false);
            change(m);
          }}
          select={(i) => {
            collapse(false);
            choose(i);
          }}
        />
        <div className="explanation">
          <h2>{air ? "تكييف سبليت" : "فلتر مياه بخمس مراحل"}</h2>
          <p>
            {air
              ? "استكشف الوحدة الداخلية من سحب الهواء لحد خروجه."
              : "استكشف مسار المياه من شمعة الرواسب لفلتر الكربون النهائي."}
          </p>
          <div className="parts">
            {items.map(([name, desc], i) => {
              const active = !collapsed && i === part;
              return (
                <div key={name}>
                  <button
                    aria-expanded={active}
                    onClick={() => {
                      collapse(active);
                      if (active) {
                        change("whole");
                        return;
                      }
                      choose(i);
                      if (mode !== "focus") change("split");
                    }}
                  >
                    {name}
                    {active ? <Minus size={17} /> : <Plus size={17} />}
                  </button>
                  {active && (
                    <div>
                      <p>{desc}</p>
                      <button
                        className="inspect"
                        onClick={() =>
                          mode === "focus" ? change("whole") : inspect(i)
                        }
                      >
                        {mode === "focus" ? (
                          <>
                            <Box size={17} />
                            عرض الجهاز كاملًا
                          </>
                        ) : (
                          <>
                            <ScanSearch size={17} />
                            افحص الجزء بمفرده
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="actions">
            <ShimmerButton
              href={"/services/" + (air ? "cooling" : "filters") + "/"}
            >
              تفاصيل الخدمة
            </ShimmerButton>
            <a
              className="textlink"
              href={"/contact/?service=" + (air ? "cooling" : "filters")}
            >
              اطلب الخدمة
            </a>
          </div>
        </div>
      </div>
      <p className="note">
        النماذج للتوضيح. شكل الأجزاء ومقاساتها بتختلف حسب الموديل.
      </p>
    </div>
  );
}
