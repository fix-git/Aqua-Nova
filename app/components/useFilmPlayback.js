"use client";
import { useEffect, useRef, useState } from "react";

export const filmUrl = "/ac-repair.mp4";
export const chapters = [
  [0, "العطل"],
  [4, "الإصلاح"],
  [18, "النتيجة"],
];
export function clock(seconds) {
  return [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function useFilmPlayback() {
  const video = useRef(null);
  const source = useRef(null);
  const request = useRef(null);
  const pending = useRef(null);
  const wantsPlay = useRef(false);
  const scrubbing = useRef(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(25.25);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [captions, setCaptions] = useState(false);
  const [ended, setEnded] = useState(false);

  useEffect(
    () => () => {
      request.current?.abort();
      if (source.current) URL.revokeObjectURL(source.current);
    },
    [],
  );

  function fail() {
    wantsPlay.current = false;
    setLoading(false);
    setPlaying(false);
    setFailed(true);
  }

  // This short film is loaded only on demand. A local object URL is seekable
  // even when a host returns the whole MP4 for a byte-range request.
  async function load() {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const timer = setTimeout(() => controller.abort(), 45000);
    setFailed(false);
    setLoading(true);
    try {
      const response = await fetch(filmUrl, { signal: controller.signal });
      if (!response.ok) throw new Error("Film unavailable");
      const file = await response.blob();
      const player = video.current;
      if (!player) return;
      if (source.current) URL.revokeObjectURL(source.current);
      source.current = URL.createObjectURL(
        file.slice(0, file.size, "video/mp4"),
      );
      player.src = source.current;
      player.load();
    } catch {
      if (video.current) fail();
    } finally {
      clearTimeout(timer);
      request.current = null;
    }
  }

  function applyPreferences() {
    const player = video.current;
    player.playbackRate = speed;
    player.muted = muted;
    const track = player.textTracks[0];
    if (track) track.mode = captions ? "showing" : "disabled";
  }
  useEffect(applyPreferences, [speed, muted, captions]);

  function resume() {
    if (!wantsPlay.current || scrubbing.current) return;
    video.current.play().catch((error) => {
      if (!video.current || error.name === "AbortError") return;
      // Some mobile browsers require another tap after an asynchronous load.
      if (error.name === "NotAllowedError") {
        wantsPlay.current = false;
        setPlaying(false);
        setLoading(false);
      } else fail();
    });
  }

  function applySeek() {
    const player = video.current;
    if (player.readyState < 1 || pending.current === null) return;
    const target = Math.min(pending.current, player.duration);
    pending.current = null;
    player.currentTime = target;
    setTime(target);
    if (player.paused) resume();
  }

  function seek(seconds, play = true) {
    pending.current = seconds;
    setTime(seconds);
    setStarted(true);
    setEnded(false);
    if (play) wantsPlay.current = true;
    if (!source.current || failed) load();
    else if (request.current) return;
    else applySeek();
  }

  function toggle() {
    const player = video.current;
    if (!started || ended || failed) {
      seek(failed ? time : 0);
      return;
    }
    if (!player.paused) {
      wantsPlay.current = false;
      player.pause();
    } else {
      wantsPlay.current = true;
      if (player.readyState >= 1) resume();
    }
  }
  function beginDrag(event) {
    event.currentTarget.setPointerCapture(event.pointerId);
    scrubbing.current = true;
    if (!started || ended) wantsPlay.current = true;
    video.current.pause();
  }
  function endDrag() {
    if (!scrubbing.current) return;
    scrubbing.current = false;
    if (!started && pending.current === null) {
      seek(0);
      return;
    }
    if (video.current.readyState >= 1 && pending.current === null) resume();
  }
  function ready() {
    const player = video.current;
    if (!player.seeking && player.readyState >= 2) setLoading(false);
  }

  const events = {
    onLoadedMetadata() {
      setDuration(video.current.duration);
      applyPreferences();
      applySeek();
    },
    onWaiting() {
      if (!scrubbing.current) setLoading(true);
    },
    onCanPlay: ready,
    onSeeked: ready,
    onPlaying() {
      setLoading(false);
      setPlaying(true);
    },
    onPause() {
      setPlaying(false);
    },
    onTimeUpdate(event) {
      if (!scrubbing.current && pending.current === null)
        setTime(event.currentTarget.currentTime);
    },
    onEnded() {
      if (scrubbing.current) return;
      wantsPlay.current = false;
      setPlaying(false);
      setLoading(false);
      setEnded(true);
    },
    onError: fail,
  };
  return {
    video,
    events,
    time,
    duration,
    started,
    ended,
    loading,
    failed,
    playing,
    seek,
    toggle,
    beginDrag,
    endDrag,
    muted,
    setMuted,
    captions,
    setCaptions,
    speed,
    setSpeed,
  };
}
