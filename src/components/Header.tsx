import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, Phone, X } from "lucide-react";
import { navigation } from "../data/site";
import { Brand } from "./Brand";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Меню сайта"
      className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
        <Brand onClick={onClose} />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Закрыть меню"
          className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line-strong text-ink-strong transition-colors hover:border-[#8799aa] hover:bg-[#f4f7fa]"
        >
          <X aria-hidden="true" size={22} />
        </button>
      </div>

      <nav
        className="flex-1 overflow-y-auto px-5 py-6"
        aria-label="Мобильная навигация"
      >
        <ul className="flex flex-col">
          {navigation.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between border-b border-line py-4 text-xl font-semibold text-ink-strong transition-colors hover:text-link"
              >
                {item.label}
                <span className="text-xs font-bold tracking-[0.14em] text-brand">
                  0{index + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3">
          <a href="tel:+73432063053" className="btn btn-primary w-full">
            <Phone aria-hidden="true" size={17} />
            Позвонить в Екатеринбург
          </a>
          <a
            href="mailto:2063053@mail.ru"
            className="btn btn-secondary w-full"
          >
            Написать на почту
          </a>
        </div>
      </nav>

      <div className="shrink-0 border-t border-line px-5 py-6 text-sm">
        <p className="font-semibold text-ink-strong">
          Приёмная в Екатеринбурге
        </p>
        <a
          href="tel:+73432063053"
          className="mt-1 block font-semibold text-link hover:text-link-hover"
        >
          +7 (343) 206-30-53
        </a>
        <p className="mt-3 text-xs leading-5 text-muted">
          Демонстрационная версия. Заявки оформляются на действующем сайте
          компании.
        </p>
      </div>
    </div>,
    document.body,
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-site flex h-[72px] items-center justify-between gap-5">
        <Brand />

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Основная навигация"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-sm font-semibold text-ink transition-colors hover:text-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+73432063053"
            className="hidden items-center gap-2 text-sm font-semibold text-ink-strong transition-colors hover:text-link xl:flex"
          >
            <Phone aria-hidden="true" size={16} className="text-brand" />
            +7 (343) 206-30-53
          </a>
          <a href="#kontakty" className="btn btn-primary hidden sm:inline-flex">
            Связаться
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line-strong text-ink-strong transition-colors hover:border-[#8799aa] hover:bg-[#f4f7fa] lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Открыть меню"
          >
            <Menu aria-hidden="true" size={22} />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
