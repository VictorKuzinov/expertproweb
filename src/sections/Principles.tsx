import { SectionHeading } from "../components/SectionHeading";
import { principles } from "../data/site";

export function Principles() {
  return (
    <section
      id="principy"
      aria-labelledby="principles-title"
      className="bg-page py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id="principles-title"
          eyebrow="03 / Принципы"
          title="Принципы работы"
          lead="Ключевые принципы, сформулированные на действующем сайте компании."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="rounded-card border border-line border-t-2 border-t-focus bg-surface p-6 shadow-card"
            >
              <p className="text-3xl font-semibold leading-none tracking-[-0.03em] text-line-strong">
                {principle.number}
              </p>
              <h3 className="mt-4 text-lg font-semibold leading-7 text-ink-strong">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {principle.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
