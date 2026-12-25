import { HUB_REFERRAL_URL } from "../config/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          aria-label="HUB - Início"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-xs">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M6 5V19M18 5V19M6 12H18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-['Plus_Jakarta_Sans'] text-xl font-extrabold tracking-tight text-[#111827]">
            HUB
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 text-sm font-medium text-[#64748B] md:flex"
          aria-label="Navegação principal"
        >
          <a
            href="#oportunidade"
            className="transition-colors hover:text-[#111827]"
          >
            Oportunidade
          </a>
          <a
            href="#atividades"
            className="transition-colors hover:text-[#111827]"
          >
            Atividades
          </a>
          <a
            href="#como-funciona"
            className="transition-colors hover:text-[#111827]"
          >
            Como funciona
          </a>
          <a
            href="#seguranca"
            className="transition-colors hover:text-[#111827]"
          >
            Segurança
          </a>
        </nav>

        <a
          href={HUB_REFERRAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] sm:text-sm"
        >
          QUERO CONHECER A HUB
        </a>
      </div>
    </header>
  );
}
