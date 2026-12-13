import { ArrowUpRight } from "lucide-react";
import { company } from "../data/site";
import { Brand } from "./Brand";

const footerLinks = [
  { label: "Действующий сайт", href: company.site },
  { label: "Портфолио", href: "https://expertpro96.ru/portfolio/" },
  { label: "Политика конфиденциальности", href: company.privacy },
  { label: "Политика обработки Cookies", href: company.cookies },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-site py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <Brand />
            <p className="mt-4 text-sm leading-6 text-muted">
              Инженерно-консалтинговый центр «ЭкспертПро». Промышленная
              безопасность, экспертиза, проектирование и техническое
              диагностирование.
            </p>
          </div>

          <nav aria-label="Ссылки в подвале">
            <ul className="grid gap-3 text-sm sm:grid-cols-2 lg:text-right">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-link transition-colors hover:text-link-hover"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 rounded-card border border-line bg-page p-4 text-sm leading-6 text-muted">
          <strong className="font-semibold text-ink-strong">
            Демонстрационная версия.
          </strong>{" "}
          Не является официальным сайтом ООО «ИКЦ ЭкспертПро».{" "}
          <a
            href={company.site}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-link underline decoration-1 underline-offset-4 hover:text-link-hover"
          >
            Действующий сайт — expertpro96.ru
          </a>
          .
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 text-xs leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2014–2026 Инженерно-консалтинговый центр ЭкспертПро</p>
          <p>Материалы и контакты — по данным действующего сайта.</p>
        </div>
      </div>
    </footer>
  );
}
