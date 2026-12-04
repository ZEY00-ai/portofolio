import { useEffect, useState } from "react";
import { supabase } from "../../services/supabaseClient.js";
import { profile } from "../../data/profile.js";
import { button, input, item } from "../shared.js";

const empty = {
  is_open_for_collaboration: true,
  hero_status_text: "",
  about_bio_1: "",
  about_bio_2: "",
  email_contact: "",
  discord_handle: "",
  github_url: "",
  linkedin_url: "",
};

const fromRow = (d) => ({
  is_open_for_collaboration: d?.is_open_for_collaboration ?? true,
  hero_status_text: d?.hero_status_text ?? "",
  about_bio_1: d?.about_bio_1 ?? "",
  about_bio_2: d?.about_bio_2 ?? "",
  email_contact: d?.email_contact ?? "",
  discord_handle: d?.discord_handle ?? "",
  github_url: d?.github_url ?? "",
  linkedin_url: d?.linkedin_url ?? "",
});

// Kolom kosong disimpan sebagai null agar halaman publik memakai teks bawaan
const orNull = (v) => v.trim() || null;

export default function SettingsTab() {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data, error: err }) => {
        if (!active) return;
        if (err) setError(err.message);
        else {
          setForm(fromRow(data));
          setLoaded(true);
        }
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const change = (e) => {
    const { name, type, checked, value } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    setSaved(false);
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setSaved(false);
    const res = await supabase.from("site_settings").upsert({
      id: 1,
      is_open_for_collaboration: form.is_open_for_collaboration,
      hero_status_text: orNull(form.hero_status_text),
      about_bio_1: orNull(form.about_bio_1),
      about_bio_2: orNull(form.about_bio_2),
      email_contact: orNull(form.email_contact),
      discord_handle: orNull(form.discord_handle),
      github_url: orNull(form.github_url),
    });
    setBusy(false);
    setError(res.error?.message ?? "");
    setSaved(!res.error);
  };

  return (
    <div className="space-y-4">
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      {loading && <p role="status">Memuat…</p>}

      {!loading && loaded && (
        <form
          onSubmit={save}
          className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}
        >
          <label className="flex min-h-11 items-center gap-3 md:col-span-2">
            <input
              name="is_open_for_collaboration"
              type="checkbox"
              checked={form.is_open_for_collaboration}
              onChange={change}
              className="h-5 w-5 accent-accent"
            />
            Terbuka untuk kolaborasi
          </label>

          <label className="md:col-span-2">
            Teks status Hero
            <input
              name="hero_status_text"
              value={form.hero_status_text}
              onChange={change}
              placeholder={`${profile.location} • ${profile.major}`}
              className={input}
            />
          </label>

          <label className="md:col-span-2">
            Tentang saya, paragraf 1
            <textarea
              name="about_bio_1"
              rows={4}
              value={form.about_bio_1}
              onChange={change}
              placeholder={profile.bio?.[0]}
              className={input}
            />
          </label>

          <label className="md:col-span-2">
            Tentang saya, paragraf 2
            <textarea
              name="about_bio_2"
              rows={4}
              value={form.about_bio_2}
              onChange={change}
              placeholder={profile.bio?.[1]}
              className={input}
            />
          </label>

          <label>
            Email kontak
            <input
              name="email_contact"
              type="email"
              value={form.email_contact}
              onChange={change}
              placeholder={profile.email}
              className={input}
            />
          </label>

          <label>
            Discord
            <input
              name="discord_handle"
              value={form.discord_handle}
              onChange={change}
              placeholder={profile.discord}
              className={input}
            />
          </label>

          <label className="md:col-span-2">
            URL GitHub
            <input
              name="github_url"
              type="url"
              value={form.github_url}
              onChange={change}
              placeholder={profile.github}
              className={input}
            />
          </label>

          <label className="md:col-span-2">
            URL LinkedIn
            <input
              name="linkedin_url"
              type="url"
              value={form.linkedin_url}
              onChange={change}
              placeholder="https://www.linkedin.com/in/..."
              className={input}
            />
          </label>

          <div className="flex items-center gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={busy}
              className={`${button} bg-ink text-white`}
            >
              {busy ? "Menyimpan…" : "Simpan"}
            </button>
            {saved && (
              <p role="status" className="font-normal text-zinc-700">
                Tersimpan.
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
