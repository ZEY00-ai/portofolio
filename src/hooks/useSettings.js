import { profile } from "../data/profile.js";
import { fetchSettings } from "../services/supabaseData.js";
import { useAsync } from "./useAsync.js";

const defaults = {
  isOpen: null, // null = belum diketahui, lencana disembunyikan
  heroStatus: `${profile.location} • ${profile.major}`,
  bio: profile.bio,
  email: profile.email,
  discord: profile.discord,
  github: profile.github,
  linkedin: profile.linkedin,
};

// Hero, Tentang, dan Kontak berbagi satu permintaan
let cache;
const load = () =>
  (cache ??= fetchSettings().catch((error) => {
    cache = undefined;
    throw error;
  }));

export function useSettings() {
  return useAsync(load).data ?? defaults;
}
