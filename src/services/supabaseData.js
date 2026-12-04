import { categoryMeta } from "../components/sections/projects/meta.js";
import {
  projects as localProjects,
  categories as localCategories,
} from "../data/projects.js";
import { stack, stackUsage } from "../data/stack.js";
import { profile } from "../data/profile.js";
import { supabase } from "./supabaseClient.js";

const colorClass = {
  pink: "bg-pink-folder",
  sky: "bg-sky-folder",
  peach: "bg-peach-folder",
  lime: "bg-lime-folder",
};

async function rows(table, order) {
  if (!supabase) return [];
  const { data, error } = await supabase.from(table).select("*").order(order);
  if (error) throw error;
  return data;
}

export async function fetchPortfolio() {
  const [cats, items] = await Promise.all([
    rows("categories", "sort_order"),
    rows("projects", "order_number"),
  ]);

  // Tabel masih kosong: pakai 5 proyek bawaan
  if (!items.length) {
    return {
      categories: localCategories,
      projects: localProjects.map((p) => ({
        ...p,
        categoryLabel: categoryMeta[p.category].label,
        color: categoryMeta[p.category].color,
      })),
    };
  }

  return {
    categories: [
      { id: "all", label: "Semua" },
      ...cats.map((c) => ({ id: c.slug, label: c.name })),
    ],
    projects: items.map((p) => {
      const category = cats.find((c) => c.name === p.category);
      return {
        id: p.id,
        category: category?.slug ?? "",
        categoryLabel: p.category,
        color: colorClass[p.accent_color],
        title: p.title,
        subtitle: p.subtitle,
        summary: p.description,
        architecture: p.architecture_notes,
        dataFlow: p.data_flow,
        tags: p.tech_stack,
        year: p.year,
        role: p.role,
        repo: p.github_url,
        demo: p.demo_url,
        image: p.thumbnail_url,
      };
    }),
  };
}

export async function fetchSkills() {
  const data = await rows("skills", "sort_order");

  if (!data.length) {
    return stack.map((g) => ({
      ...g,
      items: g.items.map((name) => ({
        name,
        usedIn: stackUsage[name]?.join(", ") ?? "",
      })),
    }));
  }

  return ["01", "02", "03", "04"].map((code, i) => {
    const list = data.filter((s) => s.category_code === code);
    return {
      label: list[0]?.category_name ?? stack[i].label,
      color: stack[i].color,
      initial: list.find((s) => s.is_default_active)?.name ?? list[0]?.name,
      items: list.map((s) => ({
        name: s.name,
        usedIn: s.used_in_projects ?? "",
      })),
    };
  });
}

export async function fetchSettings() {
  const fallback = {
    isOpen: true,
    heroStatus: `${profile.location} • ${profile.major}`,
    bio: profile.bio,
    email: profile.email,
    discord: profile.discord,
    github: profile.github,
    linkedin: profile.linkedin,
  };
  if (!supabase) return fallback;
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw error;
  if (!data) return fallback;
  return {
    isOpen: data.is_open_for_collaboration,
    heroStatus: data.hero_status_text || fallback.heroStatus,
    bio: [
      data.about_bio_1 || profile.bio[0],
      data.about_bio_2 || profile.bio[1],
    ],
    email: data.email_contact || fallback.email,
    discord: data.discord_handle || fallback.discord,
    github: data.github_url || fallback.github,
    linkedin: data.linkedin_url || fallback.linkedin,
  };
}

export async function insertMessage({ name, email, message }) {
  if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
  // Tanpa .select(): pengunjung tidak punya izin membaca pesan
  const { error } = await supabase.from("contact_messages").insert({
    sender_name: name.trim(),
    sender_email: email.trim(),
    message: message.trim(),
  });
  if (error) throw error;
}

export async function fetchBackground() {
  const [education, experiences] = await Promise.all([rows('education', 'sort_order'), rows('experiences', 'sort_order')])
  return { education, experiences }
}