"use client";

export function About() {
  return (
    <section id="about" className="py-32 md:py-48 bg-black-100 text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-gold text-sm tracking-widest uppercase mb-16 md:mb-24">
          02 — Обо мне
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
          {/* Main Content */}
          <div className="col-span-1 md:col-span-8 flex flex-col space-y-12">
            <h3 className="text-3xl md:text-5xl font-light uppercase tracking-wide leading-tight">
              Разносторонний.<br />
              Любознательный.<br />
              Начинаю путь.
            </h3>

            <div className="text-lg md:text-xl text-white/70 max-w-2xl font-light leading-relaxed space-y-6">
              <p>Разносторонность — моя сильная сторона.</p>
              <p>Я не ограничиваю себя одной сферой.</p>
              <p>
                Меня привлекают технологии,<br />
                визуальное искусство,<br />
                автоматизация,<br />
                цифровые продукты<br />
                и новые идеи.
              </p>
              <p>Это только начало пути.</p>
              <p className="text-white">Самое интересное еще впереди.</p>
            </div>
          </div>

          {/* Metrics */}
          <div className="col-span-1 md:col-span-4 flex flex-col space-y-12 md:mt-24 md:items-end">
            <div className="flex items-center space-x-6 md:justify-end w-full">
              <span className="text-5xl text-gold font-light">∞</span>
              <span className="text-sm tracking-widest uppercase text-white/50">ВОЗМОЖНОСТЕЙ</span>
            </div>
            <div className="flex items-center space-x-6 md:justify-end w-full">
              <span className="text-5xl text-gold font-light">∞</span>
              <span className="text-sm tracking-widest uppercase text-white/50">ИДЕЙ</span>
            </div>
            <div className="flex items-center space-x-6 md:justify-end w-full">
              <span className="text-5xl text-gold font-light">∞</span>
              <span className="text-sm tracking-widest uppercase text-white/50">ПОТЕНЦИАЛА</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
