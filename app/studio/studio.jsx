"use client";
import { useState, useRef, useEffect } from "react";
import {
  RotateCw,
  RotateCcw,
  Pause,
  Play,
  Layers,
  RefreshCw,
} from "lucide-react";
import { models } from "../content";
import { HoverBorderGradient, ShimmerButton } from "../ui";
import { useReducedMotion, motion } from "motion/react";

function Model({ air, part, split }) {
  const ref = useRef(null);
  const api = useRef(null);
  const [fallback, fail] = useState(false);
  const reduce = useReducedMotion();
  const [auto, spin] = useState(true);
  const [angle, turn] = useState(0);
  const state = useRef({});
  useEffect(() => {
    if (split) {
      spin(false);
      turn(0);
      api.current?.reset();
    }
  }, [split]);
  useEffect(() => {
    state.current = { part, split, angle, auto: auto && !reduce, reduce };
  }, [part, split, angle, auto, reduce]);
  useEffect(() => {
    let active = true;
    import("./renderer")
      .then(({ mount }) => {
        if (active)
          api.current = mount(
            ref.current,
            air,
            state,
            () => spin(false),
            () => {
              api.current?.dispose();
              fail(true);
            },
          );
      })
      .catch(() => {
        if (active) fail(true);
      });
    return () => {
      active = false;
      api.current?.dispose();
      api.current = null;
    };
  }, [air]);
  function rotate(d) {
    spin(false);
    turn((a) => a + d);
  }
  return (
    <div className="viewer">
      <div
        ref={ref}
        className="stage"
        role="img"
        aria-label={air ? "نموذج التكييف" : "نموذج الفلتر"}
      >
        {fallback && (
          <motion.img
            src={air ? "/air.webp" : "/water.webp"}
            alt=""
            animate={{
              scale: split ? 1.32 : 1,
              y: split ? [air ? 12 : -8, 0, air ? -10 : 14][part] + "%" : 0,
            }}
          />
        )}
      </div>
      {fallback ? (
        <p>عرض مصوّر بديل لعدم توفر العرض ثلاثي الأبعاد.</p>
      ) : (
        <>
          <div className="viewer-controls">
            <button
              className="symbol"
              aria-label="تدوير يمينًا"
              onClick={() => rotate(0.45)}
            >
              <RotateCw />
            </button>
            {!reduce && (
              <button
                className="symbol"
                aria-label={auto ? "إيقاف الدوران" : "تشغيل الدوران"}
                onClick={() => spin(!auto)}
              >
                {auto ? <Pause /> : <Play />}
              </button>
            )}
            <button
              className="symbol"
              aria-label="تدوير يسارًا"
              onClick={() => rotate(-0.45)}
            >
              <RotateCcw />
            </button>
            <button
              className="symbol"
              aria-label="إعادة المنظور"
              onClick={() => {
                spin(false);
                turn(0);
                api.current?.reset();
              }}
            >
              <RefreshCw />
            </button>
          </div>
          <p>اسحب النموذج لعرضه من زاوية مختلفة</p>
        </>
      )}
    </div>
  );
}

export default function Studio() {
  const [air, setAir] = useState(false);
  const [split, explode] = useState(false);
  const [part, choose] = useState(0);
  useEffect(
    () => setAir(new URLSearchParams(location.search).get("model") === "air"),
    [],
  );
  const items = models[Number(air)];
  function switchTo(value) {
    setAir(value);
    explode(false);
    choose(0);
    history.replaceState(null, "", "?model=" + (value ? "air" : "water"));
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
      <div className="labgrid">
        <Model key={String(air)} air={air} split={split} part={part} />
        <div>
          <h2>{air ? "كيف يبرد الهواء؟" : "إزاي بتتنقّى المياه؟"}</h2>
          <div className="parts">
            {items.map(([name, desc], i) => (
              <div key={name}>
                <button
                  aria-expanded={part === i}
                  onClick={() => {
                    choose(i);
                    explode(true);
                  }}
                >
                  {name}
                </button>
                {part === i && (
                  <motion.p initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}>
                    {desc}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
          <div className="actions">
            <HoverBorderGradient
              aria-pressed={split}
              onClick={() => explode(!split)}
            >
              <Layers size={18} />
              {split ? "تجميع الجهاز" : "فصل الأجزاء"}
            </HoverBorderGradient>
            <ShimmerButton
              href={"/services/" + (air ? "cooling" : "filters") + "/"}
            >
              تفاصيل الخدمة
            </ShimmerButton>
          </div>
        </div>
      </div>
      <p className="note">
        النماذج للتوضيح. ترتيب المكونات وشكلها بيختلفوا حسب الموديل.
      </p>
    </div>
  );
}
