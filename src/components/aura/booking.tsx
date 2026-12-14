import { Check } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { CLINIC } from "@/config/clinica";

import { TREATMENTS } from "./content";
import { PillButton } from "./pill-button";

const NO_PREFERENCE = "Ainda não sei — quero orientação";
const PERIODS = ["Manhã", "Tarde", "Sábado"] as const;

export type BookingRequest = {
  name: string;
  phone: string;
  treatment: string;
  period: string;
  notes: string;
};

export function buildWhatsAppUrl(request: BookingRequest) {
  const lines = [`Olá! Gostaria de agendar uma avaliação na ${CLINIC.name}.`];
  if (request.name) lines.push("", `Nome: ${request.name}`);
  if (request.phone) lines.push(`Telefone: ${request.phone}`);
  if (request.treatment) {
    if (!request.name) lines.push("");
    lines.push(`Interesse: ${request.treatment}`);
  }
  if (request.period) lines.push(`Período preferido: ${request.period}`);
  if (request.notes) lines.push(`Observações: ${request.notes}`);
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

const BookingContext = createContext<{ openBooking: (treatment?: string) => void } | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used inside BookingProvider");
  return context;
}

const fieldClass =
  "h-12 w-full rounded-xl border border-input bg-card px-4 text-[0.9375rem] font-normal text-foreground transition-colors duration-150 placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/15 aria-invalid:border-destructive";
const labelClass = "type-eyebrow text-muted-foreground";

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [treatment, setTreatment] = useState(NO_PREFERENCE);
  const [period, setPeriod] = useState<string>(PERIODS[0]);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const openBooking = useCallback((preset?: string) => {
    setTreatment(preset ?? NO_PREFERENCE);
    setErrors({});
    setSentUrl(null);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const notes = String(data.get("notes") ?? "")
      .trim()
      .slice(0, 500);

    const nextErrors: { name?: string; phone?: string } = {};
    if (name.length < 2) nextErrors.name = "Informe seu nome.";
    if (phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Informe um telefone com DDD.";
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) return;

    const url = buildWhatsAppUrl({ name: name.slice(0, 100), phone, treatment, period, notes });
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg gap-0 overflow-y-auto rounded-[20px] border-border bg-card p-6 sm:rounded-[20px] sm:p-9">
          {sentUrl ? (
            <div className="flex flex-col items-start gap-5 py-2">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <DialogHeader className="gap-2 space-y-0 text-left">
                <DialogTitle className="text-2xl font-light tracking-tight">
                  Quase lá — falta só enviar
                </DialogTitle>
                <DialogDescription className="type-body text-muted-foreground">
                  Abrimos o WhatsApp com a sua mensagem já preenchida. Envie por lá e nossa equipe
                  responde com os horários disponíveis.
                </DialogDescription>
              </DialogHeader>
              <div className="flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href={sentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-input px-7 text-sm font-medium transition-colors duration-200 hover:border-foreground"
                >
                  Abrir WhatsApp novamente
                </a>
                <PillButton onClick={() => setOpen(false)}>Fechar</PillButton>
              </div>
            </div>
          ) : (
            <>
              <DialogHeader className="gap-2 space-y-0 pr-8 text-left">
                <span className={labelClass}>Avaliação individualizada</span>
                <DialogTitle className="text-2xl font-light tracking-tight sm:text-[1.75rem]">
                  Agendar avaliação
                </DialogTitle>
                <DialogDescription className="type-small text-muted-foreground">
                  Preencha seus dados e continue pelo WhatsApp da clínica para confirmar o horário.
                </DialogDescription>
                <p className="type-small mt-3 text-foreground">{CLINIC.avaliacaoTexto}</p>
              </DialogHeader>

              <form onSubmit={onSubmit} noValidate className="mt-7 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="booking-name" className={labelClass}>
                    Nome
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Como podemos chamar você?"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "booking-name-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.name ? (
                    <p id="booking-name-error" className="text-sm font-normal text-destructive">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="booking-phone" className={labelClass}>
                    WhatsApp
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    placeholder="(11) 90000-0000"
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.phone ? (
                    <p id="booking-phone-error" className="text-sm font-normal text-destructive">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="booking-treatment" className={labelClass}>
                    Tratamento de interesse
                  </label>
                  <select
                    id="booking-treatment"
                    value={treatment}
                    onChange={(event) => setTreatment(event.target.value)}
                    className={cn(fieldClass, "cursor-pointer appearance-none pr-10")}
                  >
                    <option value={NO_PREFERENCE}>{NO_PREFERENCE}</option>
                    {TREATMENTS.map((item) => (
                      <option key={item.title} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className={cn(labelClass, "mb-2")}>Período preferido</legend>
                  <div className="flex flex-wrap gap-2">
                    {PERIODS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={period === option}
                        onClick={() => setPeriod(option)}
                        className={cn(
                          "h-10 cursor-pointer rounded-full border px-5 text-sm font-medium transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                          period === option
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input text-muted-foreground hover:border-foreground hover:text-foreground",
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="flex flex-col gap-2">
                  <label htmlFor="booking-notes" className={labelClass}>
                    Observações (opcional)
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    maxLength={500}
                    placeholder="Conte brevemente o que você gostaria de cuidar."
                    className={cn(fieldClass, "h-auto resize-none py-3 leading-relaxed")}
                  />
                </div>

                <PillButton type="submit" className="mt-1 w-full">
                  Continuar no WhatsApp
                </PillButton>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}
