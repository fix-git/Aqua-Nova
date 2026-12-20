"use client";
import { useEffect } from "react";
import "./page-skeleton.css";

function isPage(url) {
  return (
    url.origin === location.origin && url.pathname.endsWith("/") && !url.hash
  );
}

export default function PageSkeleton({ mark }) {
  useEffect(() => {
    const root = document.documentElement;
    let watchdog;
    let frame;
    function finish() {
      cancelAnimationFrame(frame);
      clearTimeout(watchdog);
      delete root.dataset.loading;
    }
    function start() {
      finish();
      root.dataset.loading = "next";
      // If the request is cancelled outside the page, keep this document usable.
      watchdog = setTimeout(finish, 10000);
    }
    function navigate(event) {
      if (
        event.defaultPrevented ||
        event.destination.sameDocument ||
        event.downloadRequest != null ||
        !isPage(new URL(event.destination.url))
      )
        return;
      start();
      event.signal.addEventListener("abort", finish, { once: true });
    }
    function click(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.altKey ||
        event.metaKey ||
        event.shiftKey ||
        event.ctrlKey
      )
        return;
      const link = event.target.closest?.("a[href]");
      if (
        !link ||
        (link.target && link.target !== "_self") ||
        link.hasAttribute("download")
      )
        return;
      if (isPage(new URL(link.href))) start();
    }
    function restore(event) {
      if (event.persisted) finish();
    }
    // Allow a first paint even when the page is already in the browser cache.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(finish);
    });
    const navigation = window.navigation;
    if (navigation) navigation.addEventListener("navigate", navigate);
    else window.addEventListener("click", click);
    window.addEventListener("pageshow", restore);
    return () => {
      finish();
      navigation?.removeEventListener("navigate", navigate);
      window.removeEventListener("click", click);
      window.removeEventListener("pageshow", restore);
    };
  }, []);
  return (
    <div className="pageSkeleton" role="status" aria-label="جاري تحميل الصفحة">
      <div className="skeletonBrand" aria-hidden="true">
        <div
          className="skeletonLogo"
          style={{ maskImage: mark, WebkitMaskImage: mark }}
        />
        <span dir="ltr">AQUA NOVA</span>
        <div className="skeletonTrack" />
      </div>
    </div>
  );
}
