import { profile } from "../../../data/profile.js";
import SelectionBox from "../../ui/SelectionBox.jsx";
import PortraitCard from "./PortraitCard.jsx";
import { useSettings } from "../../../hooks/useSettings.js";

// Efek magnet halus, hanya untuk mouse
function magnet(e) {
  if (
    e.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty(
    "--mx",
    `${(e.clientX - r.left - r.width / 2) * 0.06}px`,
  );
  el.style.setProperty(
    "--my",
    `${(e.clientY - r.top - r.height / 2) * 0.12}px`,
  );
}

function resetMagnet(e) {
  e.currentTarget.style.removeProperty("--mx");
  e.currentTarget.style.removeProperty("--my");
}

const icons = {
  github: (
    <path d="M9 19c-4 1.5-4-2-6-2m12 5v-4c0-1-.3-1.7-.8-2 2.8-.3 5.8-1.4 5.8-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.5 1.300a12 12 0 0 0-6.2 0C6.400 3.300 5.400 3.600 5.400 3.600a4.300 4.300 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 10c0 4.600 3 5.700 5.800 6-.5.4-.8 1-.8 2v4" />
  ),
  website: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v6M8 7.500v.01M12 17v-6m0 2.500c0-3.500 5-3.500 5 0V17" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
    </>
  ),
};

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded underline decoration-[#38BDF8] decoration-2 underline-offset-4 hover:text-accent hover:decoration-[#F472B6] motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]";

// Kotak kecil di empat sudut bingkai judul
const handle =
  "absolute h-2.5 w-2.5 border border-ink bg-white dark:border-zinc-400";

function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

export default function Hero() {
  const { isOpen, heroStatus, github } = useSettings();
  const socials = [
    { icon: "github", href: github, label: github.replace(/^https?:\/\//, "") },
    { icon: "website", href: profile.website, label: profile.websiteLabel },
    { icon: "linkedin", href: profile.linkedin, label: "LinkedIn" },
  ].filter((s) => s.href);

  return (
    <section
      id="beranda"
      className="screen dot-grid hero-grain isolate overflow-hidden"
    >
      {/* Coretan editorial */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="1.5"
      >
        <path
          className="dark:opacity-60"
          d="M-20 120C180 40 300 180 480 70"
          stroke="#38BDF8"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="dark:opacity-60"
          d="M900 760c140-110 300 20 560-120"
          stroke="#FB923C"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="dark:stroke-white"
          d="M40 700h220M40 712h140"
          stroke="#18181B"
          opacity="0.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="dark:opacity-30"
          d="M1300 60l60 60M1360 60l-60 60"
          stroke="#F472B6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="container-page grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="stagger flex min-w-0 flex-col items-start lg:col-span-7">
          <p className="mb-4 inline-flex items-center gap-2 rounded-2xl border-2 border-[#38BDF8] bg-white px-3 py-1.5 font-mono text-[13px] text-ink sm:rounded-full sm:text-sm">
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ring-4 ${isOpen === false ? "bg-zinc-500 ring-zinc-200" : "bg-green-500 ring-[#A3E635]/40"}`}
            />
            {heroStatus}
            {isOpen !== null && (
              <span className="sr-only">
                {isOpen
                  ? ", terbuka untuk kolaborasi"
                  : ", tidak membuka kolaborasi"}
              </span>
            )}
          </p>

          {/* Judul: bingkai bounding box dengan kotak kecil di sudut */}
          <div className="relative mb-7 max-w-full border border-ink px-4 pb-7 pt-10 dark:border-white/20">
            <span
              aria-hidden="true"
              className={`${handle} -left-[5px] -top-[5px]`}
            />
            <span
              aria-hidden="true"
              className={`${handle} -right-[5px] -top-[5px]`}
            />
            <span
              aria-hidden="true"
              className={`${handle} -bottom-[5px] -left-[5px]`}
            />
            <span
              aria-hidden="true"
              className={`${handle} -bottom-[5px] -right-[5px]`}
            />

            <h1 className="relative font-display text-6xl uppercase leading-none tracking-wide sm:text-8xl">
              <span className="absolute -left-1 -top-8 z-10 -rotate-6 font-script text-4xl normal-case tracking-normal sm:text-6xl">
                Daffa's
              </span>
              Portfolio
            </h1>

            <svg
              aria-hidden="true"
              className="absolute bottom-2 left-4 h-4 w-[calc(100%-2rem)]"
              viewBox="0 0 300 16"
              preserveAspectRatio="none"
              fill="none"
              strokeLinecap="round"
            >
              <path
                className="hero-underline"
                pathLength="1"
                d="M3 9C70 3 180 3 297 7"
                stroke="#F472B6"
                strokeWidth="4"
              />
              <path
                className="hero-underline"
                pathLength="1"
                d="M40 14c70-5 150-5 220-3"
                stroke="#FB923C"
                strokeWidth="2"
              />
            </svg>
          </div>

          <p className="mb-5 max-w-xl text-base leading-7 text-muted">
            {profile.tagline}
          </p>

          <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-4">
            <SelectionBox>
              <a
                href="#kontak"
                onPointerMove={magnet}
                onPointerLeave={resetMagnet}
                className="btn-primary hero-cta"
              >
                Let's Connect{" "}
                <span aria-hidden="true" className="hero-arrow">
                  →
                </span>
              </a>
            </SelectionBox>

            <a
              href="https://daffachronicle.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn chronicle-btn chronicle-foot"
            >
              <Icon name="calendar" />
              My Journey
              <span className="chronicle-arrow" aria-hidden="true">
                ↗
              </span>
              <span className="sr-only">(buka di tab baru)</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] sm:text-sm">
            {socials.map((s) => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`chronicle-foot ${linkClass}`}
              >
                <Icon name={s.icon} />
                <span>{s.label}</span>
                <span className="chronicle-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-card flex justify-center lg:col-span-5">
          <PortraitCard />
        </div>
      </div>
    </section>
  );
}