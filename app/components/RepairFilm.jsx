"use client";
import { useRef, useState } from "react";
import { Play, Clapperboard, RotateCcw } from "lucide-react";
import "./repair-film.css";

const chapters = [
  [0, "العطل"],
  [4.6, "الإصلاح"],
  [18.45, "النتيجة"],
];

export default function RepairFilm() {
  const ref = useRef(null);
  const [active, setActive] = useState(-1);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);

  function playFrom(second) {
    const player = ref.current;
    setStarted(true);
    setEnded(false);
    player.currentTime = second;
    player.play().catch((error) => {
      if (error.name === "NotSupportedError") setFailed(true);
    });
  }
  return (
    <section className="wrap repairFilm" aria-labelledby="repair-title">
      <div className="filmIntro">
        <div className="filmLabel">
          <Clapperboard size={19} />
          فيلم أكوا نوفا
        </div>
        <h2 id="repair-title">من العطل لأول نسمة</h2>
        <p id="repair-summary">
          شوف التكييف بيرجع يبرّد من تاني، من تغيير لوحة التحكّم وتنظيف المبادل
          لحد تركيب المروحة والفلاتر الجديدة.
        </p>
      </div>
      <div className="filmStage">
        <video
          ref={ref}
          controls={started && !ended}
          playsInline
          preload="none"
          poster="/ac-repair.webp"
          src="/ac-repair.mp4"
          aria-label="فيلم تجديد التكييف"
          aria-describedby="repair-summary"
          onTimeUpdate={(e) =>
            setActive(
              chapters.findLastIndex(
                ([time]) => e.currentTarget.currentTime >= time,
              ),
            )
          }
          onEnded={() => {
            setEnded(true);
            setActive(-1);
          }}
          onError={() => setFailed(true)}
        >
          <track
            kind="captions"
            src="/ac-repair.vtt"
            srcLang="ar"
            label="العربية"
          />
        </video>
        {(!started || ended) && !failed && (
          <button
            className="filmPlay"
            type="button"
            onClick={() => playFrom(0)}
            aria-label={
              ended ? "إعادة تشغيل الفيلم" : "تشغيل فيلم تجديد التكييف"
            }
          >
            <span>
              {ended ? (
                <RotateCcw size={22} />
              ) : (
                <Play size={22} fill="currentColor" />
              )}
              {ended ? "شاهد تاني" : "شغّل الفيلم"}
            </span>
            <bdi dir="ltr">00:25</bdi>
          </button>
        )}
      </div>
      {failed ? (
        <a href="/ac-repair.mp4" className="textlink">
          افتح الفيديو مباشرة
        </a>
      ) : (
        <div className="filmChapters" role="group" aria-label="مشاهد الفيلم">
          {chapters.map(([time, title], i) => (
            <button
              type="button"
              key={title}
              aria-current={active === i ? "step" : undefined}
              onClick={() => playFrom(time)}
            >
              <bdi dir="ltr">
                00:{String(Math.floor(time)).padStart(2, "0")}
              </bdi>
              {title}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
