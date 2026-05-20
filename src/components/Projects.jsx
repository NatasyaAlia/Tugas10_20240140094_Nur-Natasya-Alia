import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "IslamApp — Al-Quran Digital",
    category: "Web App",
    desc: "Aplikasi Al-Quran digital berbasis web dengan fitur baca, dengarkan murottal, pencarian ayat, dan pengingat shalat. Dibangun menggunakan React dan Tailwind CSS.",
    tech: ["React", "Tailwind CSS", "REST API", "Vite"],
    emoji: "📖",
    gradient: "from-emerald-500/20 to-teal-500/10",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
  },
  {
    id: 2,
    title: "ZakatKu — Platform Zakat Online",
    category: "Web App",
    desc: "Platform manajemen zakat digital yang memudahkan muzakki menghitung dan membayar zakat secara online, terintegrasi dengan laporan transparansi.",
    tech: ["React", "Node.js", "MySQL", "Tailwind"],
    emoji: "💚",
    gradient: "from-sky-500/20 to-blue-500/10",
    border: "border-sky-500/30",
    accent: "text-sky-400",
  },
  {
    id: 3,
    title: "EduIslam — LMS Pesantren",
    category: "Dashboard",
    desc: "Learning Management System untuk pesantren modern. Fitur kelas daring, absensi digital, manajemen santri, dan laporan akademik.",
    tech: ["React", "Vite", "Tailwind CSS", "Firebase"],
    emoji: "🎓",
    gradient: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/30",
    accent: "text-violet-400",
  },
  {
    id: 4,
    title: "DevBlog — Tech Blog",
    category: "Blog",
    desc: "Personal tech blog dengan fitur artikel, kategori, komentar, dan panel admin. Fokus pada topik pemrograman web dan teknologi Islam.",
    tech: ["React", "Markdown", "Tailwind", "Vite"],
    emoji: "✍️",
    gradient: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-500/30",
    accent: "text-orange-400",
  },
  {
    id: 5,
    title: "ShopHalal — E-Commerce",
    category: "E-Commerce",
    desc: "Platform e-commerce produk halal dengan filter kategori, keranjang belanja, wishlist, dan dashboard penjual yang intuitif.",
    tech: ["React", "Redux", "Tailwind", "REST API"],
    emoji: "🛍️",
    gradient: "from-pink-500/20 to-rose-500/10",
    border: "border-pink-500/30",
    accent: "text-pink-400",
  },
  {
    id: 6,
    title: "WeatherNow — Weather App",
    category: "Web App",
    desc: "Aplikasi cuaca real-time berbasis lokasi GPS menggunakan OpenWeather API. Menampilkan prakiraan 7 hari dengan UI yang bersih dan elegan.",
    tech: ["React", "OpenWeather API", "Tailwind", "Axios"],
    emoji: "🌤️",
    gradient: "from-cyan-500/20 to-sky-500/10",
    border: "border-cyan-500/30",
    accent: "text-cyan-400",
  },
];

const categories = ["All", "Web App", "Dashboard", "Blog", "E-Commerce"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-mono-custom text-sky-400 text-sm tracking-[0.3em] uppercase mb-3">
            What I've Built
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-sky-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-sky-500 text-slate-900 font-bold"
                  : "bg-slate-800 text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className={`card-hover bg-gradient-to-br ${project.gradient} border ${project.border} rounded-3xl p-6 flex flex-col`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{project.emoji}</div>
                <span className={`text-xs font-mono-custom ${project.accent} bg-slate-900/50 px-3 py-1 rounded-full`}>
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-white font-bold text-lg mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">
                {project.desc}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-slate-800/80 text-slate-400 px-2.5 py-1 rounded-full font-mono-custom"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-3 border-t border-slate-700/30">
                <button className={`flex items-center gap-1.5 text-xs ${project.accent} hover:opacity-70 transition-opacity font-medium`}>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </button>
                <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors font-medium">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
