import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const RIPPLE_MS = 550;
const RIPPLE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch (err) {
    console.error("[theme] animasi gagal", err);
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyDomTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);
  const busy = useRef(false);

  useEffect(() => {
    applyDomTheme(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (err) {
      console.error("[theme] animasi gagal", err);
    }
  }, [theme]);

  // Dipanggil sebagai onClick={toggleTheme} (ripple dari titik klik),
  // atau toggleTheme() tanpa argumen (ganti tema biasa).
  const toggleTheme = useCallback(
    async (event) => {
      if (busy.current) return;
      console.log("[theme] klik", { event, el: event?.currentTarget });

      const next = theme === "dark" ? "light" : "dark";
      const el = event?.currentTarget;
      const canAnimate =
        typeof document.startViewTransition === "function" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        typeof el?.getBoundingClientRect === "function";

      // Fallback: browser tanpa View Transitions, "kurangi gerakan" aktif, atau tanpa event klik
      if (!canAnimate) {
        console.log("[theme] FALLBACK tanpa animasi");
        setTheme(next);
        return;
      }

      // Titik klik; jika lewat keyboard (detail === 0) pakai tengah tombol
      const rect = el.getBoundingClientRect();
      const fromKeyboard = event.detail === 0;
      const x = fromKeyboard ? rect.left + rect.width / 2 : event.clientX;
      const y = fromKeyboard ? rect.top + rect.height / 2 : event.clientY;

      // Radius ke sudut layar terjauh
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      busy.current = true;
      const transition = document.startViewTransition(() => {
        // Kelas dark harus terpasang sinkron agar snapshot "new" sudah bertema baru
        applyDomTheme(next);
        flushSync(() => setTheme(next));
      });

      transition.finished
        .catch(() => {})
        .finally(() => {
          busy.current = false;
        });

      try {
        await transition.ready;
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: RIPPLE_MS,
            easing: RIPPLE_EASE,
            pseudoElement: "::view-transition-new(root)",
          },
        );
      } catch (err) {
        console.error("[theme] animasi gagal", err);
      }
    },
    [theme],
  );

  return { theme, toggleTheme };
}
