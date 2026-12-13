import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { projectCases } from "../data/site";

export function Projects() {
  return (
    <section
      id="proekty"
      aria-labelledby="projects-title"
      className="bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id="projects-title"
          eyebrow="04 / Проекты"
          title="Проекты из портфолио"
          lead="Примеры работ, опубликованные в портфолио компании. Полный перечень — на действующем сайте."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
          {projectCases.map((project) => (
            <article
              key={project.number}
              className="flex flex-col rounded-card border border-line bg-white p-6 transition-colors hover:border-line-strong"
            >
              <p className="text-xs font-bold tracking-[0.14em] text-brand">
                {project.number}
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-7 text-ink-strong">
                {project.client}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link mt-auto pt-6"
              >
                Смотреть проект
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>
          ))}
        </div>

        <a
          href="https://expertpro96.ru/portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-link mt-8"
        >
          Все проекты на действующем сайте
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </section>
  );
}
