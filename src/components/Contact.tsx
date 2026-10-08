import { useState, type FormEvent } from 'react';
import { Phone, Mail, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { company, serviceGroups, homeSizes } from '@/data/content';

// Flattened list of every service name for the "Service Wanted" dropdown.
const serviceOptions = serviceGroups.flatMap((group) =>
  group.services.map((service) => service.name),
);

type ContactMethod = 'Email' | 'Phone' | 'Text';

interface FormState {
  name: string;
  email: string;
  phone: string;
  homeSize: string;
  service: string;
  contactMethod: ContactMethod;
  message: string;
}

const emptyForm: FormState = {
  name: '',
  email: '',
  phone: '',
  homeSize: '',
  service: '',
  contactMethod: 'Email',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  // Validate required fields and email format on the client.
  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter your email.';
    else if (!emailPattern.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.';
    if (!form.homeSize) next.homeSize = 'Please select your home size.';
    if (!form.service) next.service = 'Please choose a service.';
    if (!form.message.trim()) next.message = 'Please tell us a little about your home.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  /**
   * handleSubmit — front-end only.
   *
   * This template does NOT send the form anywhere. It validates, shows a
   * success message, and resets.
   *
   * TODO: To actually receive submissions, connect a form service such as
   * Formspree (https://formspree.io) or Netlify Forms. For example, with
   * Formspree you would POST `form` to your endpoint here:
   *
   *   await fetch('https://formspree.io/f/YOUR_ID', {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify(form),
   *   });
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    // No network request — this is a static template.
    setSubmitted(true);
    setForm(emptyForm);
    setErrors({});
  }

  return (
    <section id="contact" className="bg-sage/10 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-forest sm:text-4xl">Request a quote</h2>
          <p className="mt-4 text-forest/70">
            Tell us about your home and we will get back to you within one
            business day.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Left: contact details */}
          <div className="space-y-6">
            <ContactDetail icon={Phone} label="Call us">
              <a href={`tel:${company.phone.replace(/[^\d+]/g, '')}`} className="hover:underline">
                {company.phone}
              </a>
            </ContactDetail>
            <ContactDetail icon={Mail} label="Email us">
              <a href={`mailto:${company.email}`} className="hover:underline">
                {company.email}
              </a>
            </ContactDetail>
            <ContactDetail icon={Clock} label="Hours">
              <ul className="space-y-1">
                {company.hours.map((h) => (
                  <li key={h.days}>
                    <span className="font-medium">{h.days}:</span> {h.time}
                  </li>
                ))}
              </ul>
            </ContactDetail>
            <ContactDetail icon={MapPin} label="Service area">
              {company.serviceAreaLabel}
            </ContactDetail>
          </div>

          {/* Right: the form */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-forest/10 sm:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-sage" aria-hidden="true" />
                <p className="mt-4 text-lg font-medium text-forest">
                  Thanks! We'll send your quote within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-forest/30 px-5 py-2 text-sm font-medium text-forest transition-colors hover:border-forest/60"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <Field label="Name" id="name" error={errors.name}>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field label="Email" id="email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field label="Phone" id="phone" error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field label="Home size" id="homeSize" error={errors.homeSize}>
                  <select
                    id="homeSize"
                    value={form.homeSize}
                    onChange={(e) => update('homeSize', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select…</option>
                    {homeSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Service wanted" id="service" error={errors.service}>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => update('service', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select…</option>
                    {serviceOptions.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </Field>

                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-forest">
                    Preferred contact method
                  </legend>
                  <div className="flex flex-wrap gap-4">
                    {(['Email', 'Phone', 'Text'] as ContactMethod[]).map((method) => (
                      <label key={method} className="flex items-center gap-2 text-forest/80">
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={form.contactMethod === method}
                          onChange={() => update('contactMethod', method)}
                          className="h-4 w-4 accent-sage"
                        />
                        {method}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field label="Message" id="message" error={errors.message}>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    className={inputClass}
                  />
                </Field>

                <button
                  type="submit"
                  className="w-full rounded-full bg-sage px-6 py-3 font-medium text-white transition-colors hover:bg-sage-dark"
                >
                  Send request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  'w-full rounded-lg border border-forest/20 bg-cream/40 px-4 py-2.5 text-forest placeholder-forest/40 transition-colors focus:border-sage';

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function ContactDetail({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <p className="font-medium text-forest">{label}</p>
        <div className="mt-1 text-forest/70">{children}</div>
      </div>
    </div>
  );
}
