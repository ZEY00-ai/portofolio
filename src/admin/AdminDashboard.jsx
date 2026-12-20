import { useState } from "react";
import { supabase } from "../services/supabaseClient.js";
import MessagesTab from "./tabs/MessagesTab.jsx";
import Overview from "./tabs/Overview.jsx";
import ProjectsTab from "./tabs/ProjectsTab.jsx";
import SkillsTab from "./tabs/SkillsTab.jsx";
import CategoriesTab from "./tabs/CategoriesTab.jsx";
import CertificatesTab from "./tabs/CertificatesTab.jsx";
import CertificateCategoriesTab from "./tabs/CertificateCategoriesTab.jsx";
import SettingsTab from "./tabs/SettingsTab.jsx";
import BackgroundTab from "./tabs/BackgroundTab.jsx";
import ChronicleTab from "./tabs/ChronicleTab.jsx";

const tabs = {
  Ringkasan: Overview,
  "Kelola Proyek": ProjectsTab,
  Kategori: CategoriesTab,
  Sertifikat: CertificatesTab,
  "Kategori Sertifikat": CertificateCategoriesTab,
  "Keahlian & Stack": SkillsTab,
  "Pesan Masuk": MessagesTab,
  Pengaturan: SettingsTab,
  "Pengalaman & Pendidikan": BackgroundTab,
  "Chronicle (2006–sekarang)": ChronicleTab,
};

export default function AdminDashboard({ email }) {
  const [tab, setTab] = useState("Ringkasan");
  const Current = tabs[tab];

  return (
    <main className="min-h-[100dvh] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-3xl uppercase">Dashboard Admin</h1>
            <p className="break-all font-mono text-xs text-muted">{email}</p>
          </div>
          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="btn-primary"
          >
            Keluar
          </button>
        </header>
        <div className="mb-6 flex flex-wrap gap-2">
          {Object.keys(tabs).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={tab === name}
              onClick={() => setTab(name)}
              className={`min-h-11 rounded border-2 border-ink px-4 text-sm font-semibold ${tab === name ? "bg-ink text-white" : "bg-white"}`}
            >
              {name}
            </button>
          ))}
        </div>
        <section className="rounded-xl border-2 border-ink bg-white p-4 shadow-[6px_6px_0_#18181B] sm:p-6">
          <Current />
        </section>
      </div>
    </main>
  );
}