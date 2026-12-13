import { ArrowUpRight } from "lucide-react";
import { company } from "../data/site";

export function DemoBar() {
  return (
    <div className="bg-panel text-panel-soft">
      <div className="container-site flex min-h-9 items-center justify-between gap-4 py-2 text-xs leading-5">
        <p className="font-medium">Демонстрационная версия сайта</p>
        <a
          className="inline-flex items-center gap-1 font-medium text-panel-soft transition-colors hover:text-panel-text"
          href={company.site}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="hidden sm:inline">Официальный сайт — </span>
          expertpro96.ru
          <ArrowUpRight aria-hidden="true" size={13} />
        </a>
      </div>
    </div>
  );
}
