"use client";

import { useEffect, useRef } from "react";
import Icon from "../Icon/Icon";
import styles from "./LoadingOverlay.module.css";

export default function LoadingOverlay() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const listArea = overlayRef.current?.parentElement;
    if (!listArea) return;

    function updatePosition() {
      const overlay = overlayRef.current;
      const area = overlay?.parentElement;
      if (!overlay || !area) return;

      const bounds = area.getBoundingClientRect();
      const top = Math.max(bounds.top, 0);
      const left = Math.max(bounds.left, 0);
      const right = Math.min(bounds.right, window.innerWidth);
      const bottom = Math.min(bounds.bottom, window.innerHeight);

      Object.assign(overlay.style, {
        top: `${top}px`,
        left: `${left}px`,
        width: `${Math.max(0, right - left)}px`,
        height: `${Math.max(0, bottom - top)}px`,
        visibility: right > left && bottom > top ? "visible" : "hidden",
      });
    }

    const resizeObserver = new ResizeObserver(updatePosition);
    resizeObserver.observe(listArea);
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    updatePosition();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className={styles.loadingOverlay}
      role="status"
      aria-live="polite"
    >
      <div className={styles.loadingDialog}>
        <Icon
          name="catalog-loading-spinner"
          width={72}
          height={72}
          className={styles.spinner}
        />
        <div className={styles.loadingMessage}>
          <p className={styles.loadingTitle}>Loading cars...</p>
          <p>
            Please wait while we fetch the best
            <br />
            cars for you
          </p>
        </div>
      </div>
    </div>
  );
}
