import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { serviceDirections } from "../data/site";

export function Services() {
  return (
    <section
      id="uslugi"
      aria-labelledby="uslugi-title"
      className="bg-page py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id="uslugi-title"
          eyebrow="01 / Направления"
          title="Четыре направления работы"
          lead="Промышленная безопасность, экспертиза, проектирование опасных производственных объектов, техническое диагностирование и обследование."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
          {serviceDirections.map((direction) => {
            const Icon = direction.icon;

            return (
              <article
                key={direction.id}
                className="flex flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-colors hover:border-line-strong sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-control bg-page text-primary">
                    <Icon aria-hidden="true" size={24} strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-bold tracking-[0.14em] text-brand">
                    {direction.number}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold leading-snug text-ink-strong">
                  {direction.title}
                </h3>

                <ul className="mt-5 space-y-2.5">
                  {direction.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-6 text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-focus"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={direction.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link mt-auto pt-6"
                >
                  Все услуги направления
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
