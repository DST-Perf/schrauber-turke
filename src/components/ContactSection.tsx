import { useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  vehicle: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPICS = [
  'OM642 Technik & Fehlersuche',
  'DST-Performance Erfahrungsaustausch',
  'Frage zu einem YouTube-Video',
  'Allgemeine Nachricht',
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    vehicle: '',
    topic: TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Bitte gib deinen Namen ein.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Bitte gib eine gültige E-Mail-Adresse ein.';
    }
    if (values.message.trim().length < 8) {
      next.message = 'Bitte schreib ein paar kurze Zeilen zu deinem Anliegen.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted({ ...form });
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm({
      name: '',
      email: '',
      vehicle: '',
      topic: TOPICS[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <section id="kontakt" className="bg-[#12171F]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="mb-3 text-sm font-medium text-[#A3B1C6]">Kontakt</p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              Frage zum OM642 oder Austausch gesucht?
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#A3B1C6]">
              Schreib mir gerne — egal ob du eine Rückfrage zu einem Video hast oder deine
              Erfahrungen mit dem V6-Diesel teilen möchtest.
            </p>

            <div className="mt-8 border-t border-[#232B38] pt-6 space-y-4">
              <a
                href="mailto:info@schrauber-turke.de"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#F87171] transition-colors hover:text-red-300"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>info@schrauber-turke.de</span>
              </a>
              <p className="text-xs leading-[1.6] text-[#7A889E]">
                Direkter Kontakt zu Ayhan Karabulut (Der Schrauber-Türke · EST. 2022).
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5 py-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#DC2626]/15 text-[#F87171]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Danke für deine Nachricht, {submitted.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#A3B1C6]">
                      In dieser Vorschau wird nichts an einen Server gesendet. Für den echten
                      Versand schick deine Nachricht direkt per E-Mail an{' '}
                      <a
                        href={`mailto:info@schrauber-turke.de?subject=${encodeURIComponent(
                          submitted.topic
                        )}&body=${encodeURIComponent(
                          `Name: ${submitted.name}\nFahrzeug: ${submitted.vehicle || '-'}\n\n${submitted.message}`
                        )}`}
                        className="text-[#F87171] underline underline-offset-4"
                      >
                        info@schrauber-turke.de
                      </a>
                      .
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[42px] rounded-lg border border-[#232B38] px-4 py-2 text-sm font-medium text-[#F1F5F9] transition-colors hover:bg-[#171E28]"
                  >
                    Neue Nachricht schreiben
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="st-name"
                        className="mb-1.5 block text-sm font-medium text-[#F1F5F9]"
                      >
                        Name
                      </label>
                      <input
                        id="st-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Dein Name"
                        className={`w-full min-h-[44px] rounded-lg border bg-[#12171F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-colors focus:border-[#F87171] focus:outline-none ${
                          errors.name ? 'border-red-500' : 'border-[#232B38]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="st-email"
                        className="mb-1.5 block text-sm font-medium text-[#F1F5F9]"
                      >
                        E-Mail-Adresse
                      </label>
                      <input
                        id="st-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@beispiel.de"
                        className={`w-full min-h-[44px] rounded-lg border bg-[#12171F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-colors focus:border-[#F87171] focus:outline-none ${
                          errors.email ? 'border-red-500' : 'border-[#232B38]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="st-vehicle"
                        className="mb-1.5 block text-sm font-medium text-[#F1F5F9]"
                      >
                        Modell / Motor (optional)
                      </label>
                      <input
                        id="st-vehicle"
                        type="text"
                        value={form.vehicle}
                        onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                        placeholder="z. B. W204 C350 CDI · OM642"
                        className="w-full min-h-[44px] rounded-lg border border-[#232B38] bg-[#12171F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-colors focus:border-[#F87171] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="st-topic"
                        className="mb-1.5 block text-sm font-medium text-[#F1F5F9]"
                      >
                        Thema
                      </label>
                      <select
                        id="st-topic"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full min-h-[44px] rounded-lg border border-[#232B38] bg-[#12171F] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#F87171] focus:outline-none"
                      >
                        {TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="st-message"
                      className="mb-1.5 block text-sm font-medium text-[#F1F5F9]"
                    >
                      Nachricht
                    </label>
                    <textarea
                      id="st-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Beschreibe kurz dein Thema, Symptom oder deine Frage..."
                      className={`w-full rounded-lg border bg-[#12171F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-colors focus:border-[#F87171] focus:outline-none ${
                        errors.message ? 'border-red-500' : 'border-[#232B38]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#7A889E]">
                      Kein Spam · Keine Werbung
                    </span>
                    <button
                      type="submit"
                      className="min-h-[44px] rounded-lg bg-[#DC2626] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
                    >
                      Nachricht senden
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
