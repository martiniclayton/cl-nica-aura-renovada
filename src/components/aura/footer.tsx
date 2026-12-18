import { CLINIC, LOCATION } from "@/config/clinica";

import { NAV_LINKS } from "./content";
import { useBooking } from "./booking";
import { CONTAINER } from "./section-heading";

export function Footer() {
  const { openBooking } = useBooking();
  const linkClass =
    "link-underline type-small w-fit text-left text-muted-foreground transition-colors duration-300 ease-calm hover:text-foreground focus-visible:outline-hidden";

  return (
    <footer id="contato" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto w-full max-w-[1400px] rounded-[20px] border border-border bg-card">
        <div className={`${CONTAINER} py-12 md:py-16`}>
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="flex flex-col gap-4 md:col-span-5">
              <span className="text-2xl font-light tracking-tight text-foreground">
                {CLINIC.name}
              </span>
              <p className="type-body max-w-xs text-muted-foreground">
                Naturalidade, escuta e precisão clínica em cada etapa do cuidado com a sua pele.
              </p>
            </div>

            <nav aria-label="Navegação do rodapé" className="flex flex-col gap-5 md:col-span-3">
              <span className="type-eyebrow text-muted-foreground">Navegação</span>
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={`/${link.href}`} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className={`${linkClass} cursor-pointer`}
                  >
                    Agendar avaliação
                  </button>
                </li>
              </ul>
            </nav>

            <div className="flex flex-col gap-5 md:col-span-4">
              <span className="type-eyebrow text-muted-foreground">Atendimento e Contato</span>
              <div className="flex flex-col gap-3">
                <p className="type-small text-muted-foreground">{LOCATION.fullAddress}</p>
                <p className="type-small text-muted-foreground">{CLINIC.hours}</p>
                <a href={CLINIC.phoneHref} className={linkClass}>
                  Telefone: {CLINIC.phone}
                </a>
                <a href={`mailto:${CLINIC.email}`} className={linkClass}>
                  {CLINIC.email}
                </a>
                <a href={`https://wa.me/${CLINIC.whatsappNumber}`} className={linkClass}>
                  WhatsApp: {CLINIC.phone}
                </a>
                <a
                  href={CLINIC.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram @{CLINIC.instagramUser}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm font-medium tracking-tight text-foreground">
              {CLINIC.name}
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="/privacidade" className={linkClass}>
                Política de Privacidade
              </a>
              <a href="/termos-de-uso" className={linkClass}>
                Termos de Uso
              </a>
            </div>
            <span className="text-xs font-normal text-muted-foreground">
              © 2026 {CLINIC.name}. Todos os direitos reservados.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
