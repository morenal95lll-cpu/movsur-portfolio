"use client";

const steps = ["ИДЕЯ", "СТРАТЕГИЯ", "РЕАЛИЗАЦИЯ", "РОСТ"];

export function Approach() {
  return (
    <section id="approach" className="py-32 md:py-48 bg-black-200 text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-gold text-sm tracking-widest uppercase mb-16 md:mb-24">
          03 — Подход
        </h2>

        <div className="flex flex-col space-y-24">
          <h3 className="text-4xl md:text-6xl font-light uppercase tracking-wide leading-tight max-w-3xl">
            СОЕДИНЯЮ ИДЕЮ<br />
            И РЕАЛИЗАЦИЮ
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step}
                className="group border-t border-white/10 pt-8 hover:border-gold transition-colors duration-500"
              >
                <div className="text-gold font-mono text-sm mb-8">
                  0{index + 1}
                </div>
                <h4 className="text-xl md:text-2xl font-light tracking-wide uppercase group-hover:text-gold transition-colors duration-500">
                  {step}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
