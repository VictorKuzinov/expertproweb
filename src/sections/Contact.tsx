import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { company } from "../data/site";

export function Contact() {
  return (
    <section
      id="kontakty"
      aria-labelledby="contact-title"
      className="section-dark bg-panel py-16 text-panel-text sm:py-20 lg:py-24"
    >
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionHeading
            id="contact-title"
            eyebrow="06 / Контакты"
            title="Свяжитесь с нами"
            lead="Позвоните в удобный офис или напишите на почту. Для оформления заявки используйте действующий сайт компании."
            dark
          />

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={company.feedback}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary-on-dark"
            >
              Оставить заявку
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a href={`mailto:${company.email}`} className="btn btn-on-dark">
              <Mail aria-hidden="true" size={17} />
              Написать на почту
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <a
              href={company.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-panel-muted transition-colors hover:text-panel-text"
            >
              <Send aria-hidden="true" size={16} />
              Telegram
            </a>
            <a
              href={company.max}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-panel-muted transition-colors hover:text-panel-text"
            >
              <MessageCircle aria-hidden="true" size={16} />
              MAX
            </a>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-6 text-panel-soft">
            Демонстрационная версия не содержит форм и не собирает
            персональные данные. Заявка оформляется на действующем сайте
            «ЭкспертПро».
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-card border border-white/15 bg-white/[0.04] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-panel-soft">
              Приёмная в Екатеринбурге
            </p>
            <a
              href="tel:+73432063053"
              className="mt-2 block text-2xl font-semibold tracking-[-0.02em] text-panel-text transition-colors hover:text-white"
            >
              +7 (343) 206-30-53
            </a>
            <p className="mt-1 text-sm text-panel-muted">Екатеринбург</p>

            <div className="mt-5 border-t border-white/10 pt-5">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-panel-text transition-colors hover:text-white"
              >
                <Mail aria-hidden="true" size={16} />
                {company.email}
              </a>
            </div>

            <div className="mt-5 border-t border-white/10 pt-5 text-sm leading-6 text-panel-muted">
              <p className="font-semibold text-panel-text">
                Офис в Екатеринбурге
              </p>
              <p className="mt-1">
                620012, г. Екатеринбург, ул. Машиностроителей, д.19, оф. 507
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
