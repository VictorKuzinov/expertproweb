import { MapPin, Phone } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { offices } from "../data/site";

export function Offices() {
  return (
    <section
      id="ofisy"
      aria-labelledby="offices-title"
      className="bg-page py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id="offices-title"
          eyebrow="05 / География"
          title="Офисы компании"
          lead="Четыре офиса в Екатеринбурге, Тюмени, Перми и Калининграде."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <article
              key={office.city}
              className="flex flex-col rounded-card border border-line bg-surface p-6"
            >
              <h3 className="text-lg font-semibold text-ink-strong">
                {office.city}
              </h3>
              <p className="mt-3 flex gap-2 text-sm leading-6 text-muted">
                <MapPin
                  aria-hidden="true"
                  size={16}
                  className="mt-1 shrink-0 text-brand"
                />
                <span>{office.address}</span>
              </p>
              <a
                href={office.phoneHref}
                className="mt-4 inline-flex items-start gap-2 text-sm font-semibold text-link transition-colors hover:text-link-hover"
              >
                <Phone
                  aria-hidden="true"
                  size={16}
                  className="mt-1 shrink-0 text-brand"
                />
                {office.phone}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
