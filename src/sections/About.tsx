import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { company } from "../data/site";

const facts = [
  { term: "Год начала работы", value: "2014" },
  {
    term: "Офисы",
    value: "Екатеринбург, Тюмень, Пермь, Калининград",
  },
  {
    term: "Лаборатория",
    value: "Собственная лаборатория неразрушающего контроля",
  },
  {
    term: "Специалисты",
    value: "Аттестованные и сертифицированные, опыт более 5 лет",
  },
] as const;

export function About() {
  return (
    <section
      id="o-kompanii"
      aria-labelledby="about-title"
      className="bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionHeading
            id="about-title"
            eyebrow="02 / О компании"
            title="Инженерно-консалтинговый центр «ЭкспертПро»"
          />

          <div className="mt-6 space-y-4 text-base leading-7 text-muted">
            <p>
              Мы оказываем услуги предприятиям различных отраслей по
              обеспечению промышленной безопасности, а также осуществляем
              практическую помощь при проектировании, ликвидации, консервации и
              техническом перевооружении опасных производственных объектов.
            </p>
            <p>
              ООО «ИКЦ ЭкспертПро» имеет собственную лабораторию
              неразрушающего контроля, современное высокоточное
              специализированное оборудование и огромный накопленный опыт, что
              гарантирует выполнение работ профессионально и в полном
              соответствии с действующим законодательством.
            </p>
            <p>
              В штате компании работают только аттестованные,
              сертифицированные специалисты с профессиональным опытом более 5
              лет.
            </p>
          </div>

          <a
            href={company.site}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-link mt-6"
          >
            Подробнее на действующем сайте
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-card bg-panel p-6 text-panel-text sm:p-8">
            <p className="eyebrow text-panel-soft">Коротко</p>
            <dl className="mt-5 divide-y divide-white/10">
              {facts.map((fact) => (
                <div key={fact.term} className="py-4 first:pt-0 last:pb-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-panel-soft">
                    {fact.term}
                  </dt>
                  <dd className="mt-1.5 text-base leading-6 text-panel-text">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-5 text-panel-soft">
              Сведения опубликованы на{" "}
              <a
                href={company.site}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-1 underline-offset-4 transition-colors hover:text-panel-text"
              >
                действующем сайте
              </a>{" "}
              компании.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
