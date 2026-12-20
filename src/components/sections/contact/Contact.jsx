import { useEffect, useRef, useState } from "react";
import { profile } from "../../../data/profile.js";
import { useSettings } from "../../../hooks/useSettings.js";
import Footer from "../../layout/Footer.jsx";
import Reveal from "../../ui/Reveal.jsx";
import ContactForm from "./ContactForm.jsx";

const chip =
  "inline-flex min-h-11 min-w-11 max-w-full items-center justify-center gap-2 rounded border-2 border-ink px-3 py-2 text-sm font-semibold text-ink !text-zinc-950 transition hover:shadow-[3px_3px_0_#18181B] motion-safe:hover:-translate-y-0.5 dark:hover:shadow-[3px_3px_0_rgb(255_255_255/0.25)]";

function CopyButton({ value, label, done, className }) {
  const [message, setMessage] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(done);
    } catch {
      setMessage(`Gagal menyalin. Salin manual: ${value}`);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3000);
  };

  return (
    <>
      <button type="button" onClick={copy} className={`${chip} ${className}`}>
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4V4h11v1" />
        </svg>
        <span className="min-w-0 break-all">{label}</span>
      </button>
      <span
        role="status"
        className={
          message
            ? "w-full break-all text-sm font-semibold text-green-800 dark:text-green-400"
            : "sr-only"
        }
      >
        {message}
      </span>
    </>
  );
}

export default function Contact() {
  const { isOpen, email, discord, github, linkedin } = useSettings();

  return (
    <section id="kontak" className="screen !pb-0">
      <div className="container-page flex flex-1 items-center pb-8">
        <Reveal className="grid w-full grid-cols-1 gap-8 rounded-xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_#18181B] md:grid-cols-2 md:gap-10 md:p-8 dark:shadow-[6px_6px_0_rgb(255_255_255/0.18)]">
          <div className="min-w-0">
            <p
              className={`mb-4 inline-flex items-center gap-2 rounded-2xl border-2 border-ink px-3 py-1.5 text-[13px] font-semibold ${isOpen ? "bg-lime-folder !text-zinc-950" : "bg-soft"} ${isOpen === null ? "invisible" : ""}`}
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${isOpen ? "bg-green-500 shadow-[0_0_8px_2px_#22C55E]" : "bg-zinc-500"}`}
              />
              {isOpen
                ? "Terbuka untuk kolaborasi & diskusi"
                : "Sedang tidak membuka kolaborasi"}
            </p>
            <p className="eyebrow">Terhubung & Kolaborasi</p>
            <h2 className="mb-3 break-words font-display text-3xl uppercase sm:text-4xl dark:text-zinc-100">
              Mari Berdiskusi tentang Sistem & Kode
            </h2>
            <p className="mb-6 hidden leading-7 text-muted sm:block">
              Terbuka untuk diskusi teknis, eksplorasi arsitektur aplikasi, atau
              kolaborasi proyek pengembangan web dan mobile.
            </p>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              GitHub @ZEY00-ai ↗
            </a>

            <div className="mt-4 flex flex-wrap gap-3">
              <CopyButton
                value={discord}
                label={`Discord: ${discord}`}
                done="Username Discord disalin!"
                className="bg-sky-folder"
              />
              {email && (
                <CopyButton
                  value={email}
                  label="Salin Email"
                  done="Email disalin!"
                  className="bg-peach-folder"
                />
              )}
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${chip} bg-pink-folder`}
                >
                  LinkedIn ↗
                </a>
              )}
            </div>
          </div>
          <ContactForm />
        </Reveal>
      </div>
      <Footer />
    </section>
  );
}