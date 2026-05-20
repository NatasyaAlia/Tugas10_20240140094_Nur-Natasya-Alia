import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  const contacts = [
    { label: "Email", value: "nur.natasya.ft24@mail.umy.ac.id", icon: "📧", href: "mailto:nur.natasya.ft24@mail.umy.ac.id" },
    { label: "GitHub", value: "github.com/natasyaalia", icon: "🐙", href: "#" },
    { label: "Instagram", value: "@natasyaaa_aliaa", icon: "📸", href: "#" },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-mono-custom text-sky-400 text-sm tracking-[0.3em] uppercase mb-3">
            Let's Talk
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-sky-500 rounded-full mx-auto mt-4" />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Terbuka untuk kolaborasi, project freelance, atau sekadar ngobrol soal teknologi. 
            Jangan ragu untuk menghubungi saya!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-xl mb-6">Contact Information</h3>
            <div className="space-y-4 mb-8">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-sky-500/40 transition-all duration-200 group"
                >
                  <div className="text-2xl w-12 h-12 flex items-center justify-center bg-slate-700/50 rounded-xl group-hover:scale-110 transition-transform">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-slate-500 text-xs">{c.label}</div>
                    <div className="text-white font-medium text-sm">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Quote */}
            <div className="bg-gradient-to-br from-sky-500/10 to-violet-500/10 border border-sky-500/20 rounded-2xl p-6">
              <p className="text-slate-300 text-sm leading-relaxed italic">
                "Setiap kata yang diucapkan akan dipertanggungjawabkan. Maka, mari 
                berkomunikasi dengan penuh kejujuran dan niat yang baik."
              </p>
              <p className="text-sky-400 text-xs mt-3 font-mono-custom">— Q.S. Qaf: 18</p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-white font-bold text-xl mb-6">Send a Message</h3>
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-64 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl">
                <div className="text-5xl mb-4">✅</div>
                <p className="text-emerald-400 font-bold text-lg">Pesan Terkirim!</p>
                <p className="text-slate-400 text-sm mt-2">Terima kasih, akan segera dibalas.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-slate-400 text-sm block mb-1.5">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Natasya Alia"
                    className="w-full bg-slate-800/60 border border-slate-700 focus:border-sky-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-sm block mb-1.5">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="Natasya@email.com"
                    className="w-full bg-slate-800/60 border border-slate-700 focus:border-sky-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-sm block mb-1.5">Pesan</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Halo Ahmad, saya ingin..."
                    className="w-full bg-slate-800/60 border border-slate-700 focus:border-sky-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 outline-none transition-colors text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-sky-500 hover:bg-sky-400 text-slate-900 font-bold py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-sky-500/30 text-sm"
                >
                  Kirim Pesan 🚀
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
