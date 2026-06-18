"use client";

export function Contacts() {
  return (
    <section id="contacts" className="py-32 md:py-48 bg-black-200 text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-gold text-sm tracking-widest uppercase mb-16 md:mb-24">
          05 — Контакты
        </h2>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
          <div className="flex flex-col space-y-12 max-w-2xl">
            <h3 className="text-4xl md:text-7xl font-light uppercase tracking-wide leading-tight">
              ДАВАЙ СОЗДАДИМ<br />
              ЧТО-ТО ВАЖНОЕ
            </h3>
          </div>

          <div className="flex flex-col space-y-8 md:text-right">
            <div>
              <p className="text-white/50 text-xs tracking-widest uppercase mb-2">Telegram</p>
              <a
                href="https://t.me/llMontanoll"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl md:text-2xl font-light hover:text-gold transition-colors duration-300"
              >
                @llMontanoll
              </a>
            </div>

            <div>
              <p className="text-white/50 text-xs tracking-widest uppercase mb-2">Email</p>
              <a
                href="mailto:morenal95lll@gmail.com"
                className="text-xl md:text-2xl font-light hover:text-gold transition-colors duration-300"
              >
                morenal95lll@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
