export const stack = [
  {
    label: "Backend & API",
    color: "bg-pink-folder",
    items: [
      "PHP (Laravel, CodeIgniter 4)",
      "Node.js (Express)",
      "Python (FastAPI, Flask)",
      "REST API & Sanctum",
    ],
  },
  {
    label: "Frontend & Mobile",
    color: "bg-sky-folder",
    items: [
      "JavaScript / TypeScript",
      "Vue.js & React / Next.js",
      "Flutter & Dart",
      "Riverpod",
      "Tailwind CSS & Bootstrap",
    ],
  },
  {
    label: "Database & BaaS",
    color: "bg-peach-folder",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Supabase"],
  },
  {
    label: "DevOps & Tools",
    color: "bg-lime-folder",
    items: [
      "Docker & Docker Compose",
      "Git & GitHub",
      "Laravel Herd / Laragon",
      "Vercel",
      "Insomnia / API Testing",
    ],
  },
];

// Nama harus sama persis dengan yang ada di `items`.
// Yang tidak terdaftar akan tampil dengan keterangan netral.
export const stackUsage = {
  "PHP (Laravel, CodeIgniter 4)": [
    "KostHub",
    "E-Commerce Microservices",
    "UMKM.in",
    "StaffSync",
  ],
  "Node.js (Express)": ["E-Commerce Microservices"],
  "Python (FastAPI, Flask)": ["E-Commerce Microservices"],
  "REST API & Sanctum": ["UMKM.in"],
  "JavaScript / TypeScript": [
    "KostHub",
    "E-Commerce Microservices",
    "Website portofolio ini",
  ],
  "Vue.js & React / Next.js": ["KostHub", "Website portofolio ini"],
  "Flutter & Dart": ["KoNyoHa Mobile App", "UMKM.in"],
  "Tailwind CSS & Bootstrap": ["Website portofolio ini"],
  MySQL: ["E-Commerce Microservices", "StaffSync"],
  PostgreSQL: ["KoNyoHa Mobile App", "E-Commerce Microservices"],
  MongoDB: ["E-Commerce Microservices"],
  Supabase: ["KoNyoHa Mobile App", "KostHub"],
  "Docker & Docker Compose": ["E-Commerce Microservices", "KostHub"],
  Vercel: ["Website portofolio ini"],
};
