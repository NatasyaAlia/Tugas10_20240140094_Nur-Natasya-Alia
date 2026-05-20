const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono-custom text-sky-400 font-bold">&lt;Natsya&gt;</div>
        <p className="text-slate-500 text-sm text-center">
          © 2024 Natasya Alia · Dibuat dengan ❤️ menggunakan React + Vite + Tailwind CSS
        </p>
        <p className="text-slate-600 text-xs font-mono-custom">v1.0.0</p>
      </div>
    </footer>
  );
};

export default Footer;
