import { ArrowRight } from "lucide-react";
import { asset, company, heroFacts } from "../data/site";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="section-dark bg-panel text-panel-text"
    >
      <div className="container-site py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl">
          <p className="eyebrow text-panel-soft">
            Инженерно-консалтинговый центр «ЭкспертПро»
          </p>
          <h1 id="hero-title" className="hero-title mt-4">
            Промышленная безопасность
            <span className="mt-2 block text-panel-muted">
              Экспертиза, проектирование, документация
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-panel-muted sm:text-lg sm:leading-8">
            Помогаем организовать эффективное взаимодействие с Федеральной
            службой по экологическому, технологическому и атомному надзору —
            Ростехнадзором.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={company.feedback}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary-on-dark"
            >
              Получить консультацию
              <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a href="#uslugi" className="btn btn-on-dark">
              Направления работы
            </a>
          </div>
          <p className="mt-3 text-xs leading-5 text-panel-soft">
            Заявка оформляется на действующем сайте компании.
          </p>
        </div>

        <dl className="mt-10 grid gap-5 border-t border-white/15 pt-7 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4 lg:gap-8">
          {heroFacts.map((fact) => (
            <div key={fact.value}>
              <dt className="text-base font-semibold leading-6 text-panel-text sm:text-lg">
                {fact.value}
              </dt>
              <dd className="mt-1 text-sm leading-6 text-panel-muted">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="relative mt-8 h-40 overflow-hidden rounded-card border border-white/10 sm:h-56 lg:h-60">
          <img
            src={asset("images/hero-industrial.webp")}
            alt="Промышленная технологическая установка"
            width="1440"
            height="361"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-panel/80 via-panel/30 to-transparent"
          />
          <p className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-[0.14em] text-panel-muted sm:bottom-5 sm:left-5">
            Экспертиза · Проектирование · Диагностика
          </p>
        </div>
      </div>
    </section>
  );
}
