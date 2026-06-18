export function Footer() {
  return (
    <footer className="py-12 bg-black-300 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/50 tracking-widest font-mono">
        <div>© 2026 MOVSUR</div>
        <div className="hidden md:block text-gold">/</div>
        <div className="uppercase">ИССЛЕДУЮ • СОЗДАЮ • ВОПЛОЩАЮ</div>
      </div>
    </footer>
  );
}
