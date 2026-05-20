import { useState, useEffect } from "react";

const Hero = () => {
  const roles = ["Frontend Developer", "UI/UX Enthusiast", "React Developer", "Web Designer"];
  const [currentRole, setCurrentRole] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[currentRole];
    let i = typing ? displayed.length : displayed.length - 1;

    const timeout = setTimeout(() => {
      if (typing) {
        setDisplayed(target.slice(0, i + 1));
        if (i + 1 === target.length) {
          setTimeout(() => setTyping(false), 1500);
        }
      } else {
        setDisplayed(target.slice(0, i));
        if (i === 0) {
          setTyping(true);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    }, typing ? 80 : 50);

    return () => clearTimeout(timeout);
  }, [displayed, typing, currentRole]);

  return (
    <section
      id="hero"
      className="min-h-screen bg-slate-950 relative overflow-hidden flex items-center"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(56,189,248,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,189,248,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="max-w-6xl mx-auto px-6 py-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1 animate-fadeInUp">
            <p className="font-mono-custom text-sky-400 text-sm tracking-[0.3em] uppercase mb-4">
              Hello, World! 👋
            </p>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-4">
              Natasya<br />
              <span className="gradient-text">Alia</span>
            </h1>
            <div className="flex items-center gap-2 mb-6 h-10">
              <span className="text-slate-400 text-xl">I'm a</span>
              <span className="text-sky-400 text-xl font-semibold font-mono-custom">
                {displayed}
                <span className="animate-blink ml-0.5 text-sky-300">|</span>
              </span>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8">
              Mahasiswa Teknik Informatika yang passionate dalam membangun antarmuka
              web yang indah, responsif, dan berdampak. Berfokus pada pengalaman
              pengguna yang bermakna.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-sky-500 hover:bg-sky-400 text-slate-900 font-bold px-8 py-3 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-sky-500/30"
              >
                Lihat Projects
              </a>
              <a
                href="#contact"
                className="border border-sky-500/50 text-sky-400 hover:bg-sky-500/10 font-semibold px-8 py-3 rounded-full transition-all duration-200"
              >
                Hubungi Saya
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-slate-800">
              {[
                { value: "15+", label: "Projects" },
                { value: "3+", label: "Years Learning" },
                { value: "10+", label: "Technologies" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-extrabold text-white">{stat.value}</div>
                  <div className="text-slate-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar */}
          <div className="flex-shrink-0 animate-float">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-3xl overflow-hidden border-2 border-sky-500/30 shadow-2xl shadow-sky-500/10">
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">👨‍💻</div>
                    <div className="font-mono-custom text-sky-400 text-sm">Natasya Alia</div>
                  </div>
                </div>
              </div>
              {/* Decorative corner */}
              <div className="absolute -top-3 -right-3 w-full h-full rounded-3xl border-2 border-violet-500/20" />
              {/* Badge */}
              <div className="absolute -bottom-4 -left-4 bg-slate-800 border border-slate-700 rounded-2xl px-4 py-2 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white text-sm font-medium">Available for Work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
