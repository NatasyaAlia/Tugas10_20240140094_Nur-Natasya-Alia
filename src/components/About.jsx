const About = () => {
  const info = [
    { label: "Nama", value: "Natasya Alia" },
    { label: "NIM", value: "2024040094" },
    { label: "Program Studi", value: "Teknologi Informasi" },
    { label: "Universitas", value: "Universitas Muhammadiyah Yogyakarta" },
    { label: "Semester", value: "4 (Empat)" },
    { label: "Domisili", value: "Yogyakarta, Indonesia" },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-mono-custom text-sky-400 text-sm tracking-[0.3em] uppercase mb-3">
            Get to Know Me
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-sky-500 rounded-full mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: description */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Seorang Developer yang{" "}
              <span className="text-sky-400">Passionate</span>
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Saya adalah mahasiswi Teknologi Informasi UMY semester 4 yang memiliki
              ketertarikan mendalam terhadap pengembangan web, terutama pada sisi
              frontend. Saya percaya bahwa teknologi yang baik bukan hanya soal
              fungsi, tetapi juga tentang estetika dan kemudahan penggunaan.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              Dengan dasar pemikiran Islam sebagai panduan, saya berupaya
              mengembangkan teknologi yang membawa maslahat dan nilai positif bagi
              masyarakat — sesuai prinsip bahwa ilmu adalah amanah yang harus
              dipertanggungjawabkan.
            </p>

            {/* Quote */}
            <div className="border-l-4 border-sky-500 pl-4 py-2 bg-sky-500/5 rounded-r-lg mb-8">
              <p className="text-slate-300 italic text-sm">
                "Menuntut ilmu adalah kewajiban bagi setiap muslim."
              </p>
              <p className="text-sky-400 text-xs mt-1 font-mono-custom">— H.R. Ibnu Majah</p>
            </div>

            {/* Download CV */}
            <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-6 py-3 rounded-full transition-all duration-200 hover:border-sky-500/50 group">
              <svg className="w-4 h-4 text-sky-400 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm font-medium">Download CV</span>
            </button>
          </div>

          {/* Right: info table */}
          <div className="bg-slate-800/50 rounded-3xl border border-slate-700/50 p-8">
            <h4 className="text-white font-bold mb-6 font-mono-custom text-sm tracking-widest uppercase text-sky-400">
              // Personal Info
            </h4>
            <div className="space-y-4">
              {info.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between py-3 border-b border-slate-700/50 last:border-0"
                >
                  <span className="text-slate-500 text-sm w-32 flex-shrink-0">{item.label}</span>
                  <span className="text-slate-200 text-sm font-medium text-right">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
