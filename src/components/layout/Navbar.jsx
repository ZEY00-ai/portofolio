import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../hooks/useTheme";

const links = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "proyek", label: "Proyek" },
  { id: "keahlian", label: "Keahlian" },
  { id: "sertifikat", label: "Sertifikat" },
  { id: "kontak", label: "Kontak" },
];

// Durasi dan kurva yang sama dipakai semua bagian supaya bergerak serempak
const spring =
  "motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const [menuW, setMenuW] = useState(0);
  // Tema + ripple lingkaran ada di hooks/useTheme.js
  const { theme, toggleTheme } = useTheme();
  const ref = useRef(null);
  const toggleRef = useRef(null);
  const rowRef = useRef(null);
  const pointer = useRef("");
  const current = links.find((link) => link.id === active);
  const isDark = theme === "dark";

  // Ukur lebar asli baris menu, supaya lebar kotak bisa dianimasikan dalam px
  useEffect(() => {
    const el = rowRef.current;
    const ro = new ResizeObserver(() => setMenuW(el.offsetWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scroll-spy: tandai section yang sedang berada di tengah layar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document
      .querySelectorAll("main > section")
      .forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Fokus dikembalikan dulu ke tombol utama, baru menu ditutup
  const close = () => {
    if (ref.current.contains(document.activeElement)) toggleRef.current.focus();
    setOpen(false);
  };

  // Tutup dengan tombol Esc atau tap/klik di luar
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    const onDown = (e) => !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const handleToggle = () => {
    // Mouse: selalu buka. Sentuh dan keyboard: buka/tutup.
    setOpen((v) => (pointer.current === "mouse" ? true : !v));
    pointer.current = "";
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center pt-2">
      <div
        ref={ref}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setOpen(true)}
        onBlur={(e) =>
          e.relatedTarget &&
          !ref.current.contains(e.relatedTarget) &&
          setOpen(false)
        }
        style={{ width: open && menuW ? menuW + 24 : 256 }}
        className={`pointer-events-auto relative max-w-[95vw] overflow-hidden rounded-[28px] bg-ink text-white shadow-lg motion-safe:transition-[width,padding] dark:bg-neutral-900 dark:ring-1 dark:ring-white/15 ${spring} ${
          open ? "p-3" : "p-1.5"
        }`}
      >
        {/* Baris atas: DA, judul, tombol tema, tombol tutup */}
        <div className="flex items-center justify-between gap-1">
          <button
            ref={toggleRef}
            type="button"
            onPointerDown={(e) => (pointer.current = e.pointerType)}
            onClick={handleToggle}
            aria-expanded={open}
            aria-controls="island-menu"
            className="flex h-9 min-w-0 flex-1 items-center justify-between focus-visible:-outline-offset-2"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-mono text-xs text-ink">
              DA
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-ink bg-[#4ADE80] motion-safe:animate-pulse dark:border-neutral-900"
              />
            </span>
            <span
              key={open ? "navigasi" : active}
              className="fade-up flex-1 truncate px-2 text-center text-xs font-semibold uppercase tracking-wider"
            >
              {open ? "Navigasi" : current?.label}
            </span>
            <span className="sr-only">Menu navigasi</span>
          </button>

          {/* Tombol tema: onClick={toggleTheme} meneruskan event klik, jadi ripple keluar dari titik klik */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:-outline-offset-2"
          >
            {/* Bulan sabit: tampil di mode terang (aksi: ke gelap), berputar keluar di mode gelap */}
            <svg
              viewBox="0 0 24 24"
              className="absolute inset-0 m-auto h-4 w-4 rotate-0 scale-100 motion-safe:transition-transform motion-safe:duration-300 dark:-rotate-90 dark:scale-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
            {/* Matahari: tersembunyi di mode terang, berputar masuk di mode gelap (aksi: ke terang) */}
            <svg
              viewBox="0 0 24 24"
              className="absolute inset-0 m-auto h-4 w-4 rotate-90 scale-0 motion-safe:transition-transform motion-safe:duration-300 dark:rotate-0 dark:scale-100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>

          {open && (
            <button
              type="button"
              onClick={close}
              aria-label="Tutup menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:-outline-offset-2"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>

        {/* Baris menu: tinggi lewat grid-rows, isi lewat opacity + translateY + scale */}
        <div
          id="island-menu"
          className={`grid motion-safe:transition-[grid-template-rows,visibility] ${spring} ${
            open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          }`}
        >
          <nav
            aria-label="Navigasi utama"
            className="min-h-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              ref={rowRef}
              className={`mx-auto flex w-max origin-top gap-1 pt-3 motion-safe:transition-[opacity,transform] ${spring} ${
                open
                  ? "translate-y-0 scale-100 opacity-100 motion-safe:delay-75"
                  : "-translate-y-2 scale-95 opacity-0"
              }`}
            >
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`flex shrink-0 items-center justify-center rounded-full px-2 py-2 text-[11px] font-semibold uppercase tracking-normal focus-visible:-outline-offset-2 sm:px-3.5 sm:text-xs sm:tracking-wider ${
                    active === link.id
                      ? "bg-white text-ink"
                      : "hover:bg-white/15"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}