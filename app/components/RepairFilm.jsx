"use client";
import { useEffect, useState, useRef } from "react";
import {
  Play,
  Clapperboard,
  RotateCcw,
  Pause,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  Settings2,
  Download,
  Captions,
  Gauge,
  Check,
} from "lucide-react";
import { Panel } from "../guide";
import { useFilmPlayback, chapters, clock, filmUrl } from "./useFilmPlayback";
import "./repair-film.css";

function FilmSettings({ film, close }) {
  return (
    <Panel className="filmSettings" name="إعدادات الفيديو" close={close}>
      <div className="rateTitle">
        <Gauge size={20} />
        سرعة التشغيل
      </div>
      <div
        className="playRates"
        dir="ltr"
        role="group"
        aria-label="سرعة التشغيل"
      >
        {[0.5, 1, 1.25, 1.5, 2].map((rate) => (
          <button
            type="button"
            key={rate}
            aria-pressed={rate === film.speed}
            onClick={() => film.setSpeed(rate)}
          >
            {rate}×
          </button>
        ))}
      </div>
      <button
        type="button"
        className="filmOption"
        aria-pressed={film.captions}
        onClick={() => film.setCaptions(!film.captions)}
      >
        <Captions size={21} />
        الشرح العربي
        <span>
          {film.captions ? (
            <>
              <Check size={17} />
              مفعّل
            </>
          ) : (
            "متوقف"
          )}
        </span>
      </button>
      <a className="filmOption" href={filmUrl} download="Aqua-Nova-Repair.mp4">
        <Download size={20} />
        تنزيل الفيديو<span dir="ltr">MP4 · 720p</span>
      </a>
    </Panel>
  );
}

function FilmLoader() {
  return (
    <div className="filmLoader" role="status" aria-label="جاري تحميل الفيديو">
      <div className="skeletonLogo" aria-hidden="true" />
      <div className="skeletonTrack" aria-hidden="true" />
    </div>
  );
}

function FilmPlayer({ film }) {
  const stage = useRef(null);
  const poster = useRef(null);
  const [posterPending, setPosterPending] = useState(true);
  const [settings, setSettings] = useState(false);
  const [wide, setWide] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const full = wide || expanded;
  useEffect(() => {
    if (poster.current?.complete) setPosterPending(false);
    const update = () => setWide(document.fullscreenElement === stage.current);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const esc = (event) => {
      if (event.key === "Escape" && !settings) setExpanded(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [expanded, settings]);
  async function resize() {
    if (wide) {
      await document.exitFullscreen();
      return;
    }
    if (expanded) {
      setExpanded(false);
      return;
    }
    if (stage.current.requestFullscreen) {
      try {
        await stage.current.requestFullscreen();
        return;
      } catch {}
    }
    setExpanded(true);
  }
  const playLabel = film.failed
    ? "إعادة المحاولة"
    : film.ended
      ? "إعادة تشغيل الفيلم"
      : film.playing
        ? "إيقاف مؤقت"
        : "تشغيل فيلم تجديد التكييف";
  const PlayIcon =
    film.ended || film.failed ? RotateCcw : film.playing ? Pause : Play;
  const busy = film.loading || (!film.started && posterPending);
  return (
    <div
      className={"filmStage" + (expanded ? " filmExpanded" : "")}
      ref={stage}
    >
      <div className="filmPicture" aria-busy={busy}>
        <video
          ref={film.video}
          playsInline
          preload="auto"
          aria-label="فيلم تجديد التكييف"
          aria-describedby="repair-summary"
          {...film.events}
        >
          <track
            kind="captions"
            src="/ac-repair.vtt"
            srcLang="ar"
            label="العربية"
          />
        </video>
        {!film.started && (
          <img
            ref={poster}
            className="filmPoster"
            alt=""
            src="/ac-repair.webp"
            onLoad={() => setPosterPending(false)}
            onError={() => setPosterPending(false)}
          />
        )}
        <button
          className="filmPlay"
          type="button"
          aria-label={playLabel}
          onClick={film.toggle}
          disabled={busy}
        >
          {(!film.started || film.ended || film.failed) && !busy && (
            <span>
              <PlayIcon size={20} />
              {film.failed
                ? "إعادة المحاولة"
                : film.ended
                  ? "شاهد تاني"
                  : "شغّل الفيلم"}
            </span>
          )}
          {film.started &&
            !film.playing &&
            !film.ended &&
            !busy &&
            !film.failed && (
              <span>
                <Play size={19} />
                متابعة
              </span>
            )}
        </button>
        {busy && <FilmLoader />}
      </div>
      <div className="filmControls" dir="ltr">
        <input
          type="range"
          dir="ltr"
          min="0"
          max={film.duration}
          step="0.01"
          value={film.time}
          aria-label="موضع الفيديو"
          aria-valuetext={clock(film.time)}
          style={{ "--played": (100 * film.time) / film.duration + "%" }}
          onPointerDown={film.beginDrag}
          onLostPointerCapture={film.endDrag}
          onPointerUp={film.endDrag}
          onPointerCancel={film.endDrag}
          onChange={(event) =>
            film.seek(Number(event.target.value), !film.started || film.ended)
          }
          onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
            event.preventDefault();
            film.seek(
              Math.max(
                0,
                Math.min(
                  film.duration,
                  film.time + (event.key === "ArrowRight" ? 1 : -1),
                ),
              ),
              !film.started || film.ended,
            );
          }}
        />
        <div className="filmToolbar">
          <button
            type="button"
            aria-label={film.playing ? "إيقاف الفيديو" : "تشغيل الفيديو"}
            onClick={film.toggle}
            disabled={busy}
          >
            <PlayIcon />
          </button>
          <button
            type="button"
            aria-label={film.muted ? "تشغيل الصوت" : "كتم الصوت"}
            onClick={() => film.setMuted(!film.muted)}
          >
            {film.muted ? <VolumeX /> : <Volume2 />}
          </button>
          <span className="filmTime">
            <b>{clock(film.time)}</b> / {clock(film.duration)}
          </span>
          <button
            type="button"
            aria-label="إعدادات الفيديو"
            aria-haspopup="dialog"
            onClick={() => setSettings(true)}
          >
            <Settings2 />
          </button>
          <button
            type="button"
            aria-label={full ? "الخروج من ملء الشاشة" : "ملء الشاشة"}
            onClick={resize}
          >
            {full ? <Minimize /> : <Maximize />}
          </button>
        </div>
      </div>
      {settings && (
        <FilmSettings film={film} close={() => setSettings(false)} />
      )}
    </div>
  );
}

export default function RepairFilm() {
  const film = useFilmPlayback();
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
      <FilmPlayer film={film} />
      <div className="filmLinks">
        <div className="filmChapters" role="group" aria-label="مشاهد الفيلم">
          {chapters.map(([time, title], i) => (
            <button
              type="button"
              key={title}
              aria-current={
                film.started &&
                film.time >= time &&
                film.time < (chapters[i + 1]?.[0] ?? Infinity)
                  ? "step"
                  : undefined
              }
              onClick={() => film.seek(time)}
            >
              <bdi dir="ltr">{clock(time)}</bdi>
              {title}
            </button>
          ))}
        </div>
        {film.failed && (
          <p role="alert">
            تعذّر تشغيل الفيلم.{" "}
            <a href={filmUrl} className="textlink">
              افتح الفيديو مباشرة
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
