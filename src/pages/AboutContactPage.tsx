import { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FramedCakeImage } from '../components/FramedCakeImage';
import { Reveal } from '../components/Reveal';
import type { AppRoute } from '../utils/router';

interface AboutContactPageProps {
  onNavigate: (route: AppRoute) => void;
}

interface InquiryFormState {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  message: string;
}

type InquiryErrors = Partial<Record<keyof InquiryFormState, string>>;

const ATELIER_STORY_IMAGES = [
  {
    src: '/images/wedding-cakes/16-pastel-pink-lavender-baker.jpg',
    alt: 'Pastry chef smiling while placing floral accents on a three-tier pastel pink and lavender ombré wedding cake',
    title: 'Color & Botanical Harmony',
    caption: 'Custom blush and lavender gradients mixed by eye to echo bridal florals.',
  },
  {
    src: '/images/wedding-cakes/28-baker-decorating-pastel-floral-cake.jpg',
    alt: 'Pastry chef using precision tweezers to arrange pastel pink and lavender roses onto a white wedding cake',
    title: 'Petal-by-Petal Placement',
    caption: 'Precision tweezer work ensures zero bruising on delicate organic roses.',
  },
  {
    src: '/images/wedding-cakes/31-baker-love-topper-blush-cake.jpg',
    alt: 'Baker arranging pink roses and greenery on a textured two-tier white wedding cake with a gold Love topper',
    title: 'Bespoke Finishing Touches',
    caption: 'Hand-combed buttercream texture finished with custom script toppers.',
  },
  {
    src: '/images/wedding-cakes/18-couple-cutting-wedding-cake.jpg',
    alt: 'Newlywed couple cutting a three-tier ivory wedding cake decorated with cascading white roses',
    title: 'Made for the Moment',
    caption: 'Balanced internal structure and chilled cream frosting ready for your first slice.',
  },
];

export function AboutContactPage({ onNavigate }: AboutContactPageProps) {
  const [form, setForm] = useState<InquiryFormState>({
    name: '',
    email: '',
    phone: '',
    weddingDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const validate = (values: InquiryFormState): InquiryErrors => {
    const next: InquiryErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const phoneDigits = values.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      next.phone = 'Please enter a valid phone number with at least 7 digits.';
    }
    if (!values.weddingDate) {
      next.weddingDate = 'Please select your wedding or event date.';
    } else {
      const selected = new Date(`${values.weddingDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(selected.getTime()) || selected < today) {
        next.weddingDate = 'Please choose today or a future celebration date.';
      }
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      next.message = 'Please share a few details about your celebration (at least 15 characters).';
    }
    return next;
  };

  const handleFieldChange = (field: keyof InquiryFormState, value: string) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (errors[field]) {
      const revalidated = validate(updated);
      setErrors((prev) => ({ ...prev, [field]: revalidated[field] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', phone: '', weddingDate: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="page-fade-enter">
      {/* Editorial Intro */}
      <section className="bg-[#FAF7F0] border-b border-[#E8D7B9] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
              Our Atelier & Consultations
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] text-[#282525] text-balance">
              Pastry Craftsmanship Guided by Couture Restraint
            </h1>
            <p className="mt-6 text-[17px] md:text-[18px] leading-[1.7] text-[#282525]/85">
              Ever After Cake Atelier approaches every wedding centerpiece like an heirloom
              garment: thoughtful internal structure, luminous natural tones, and ingredients chosen
              for memorable depth on the palate.
            </p>
          </div>
        </div>
      </section>

      {/* Story, Philosophy & Four Atelier Images */}
      <section className="bg-white py-20 border-b border-[#E8D7B9]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="font-serif text-3xl font-medium text-[#282525]">
                  Bakery Story & Philosophy
                </h2>
                <p className="mt-4 text-base md:text-[17px] leading-[1.75] text-[#282525]/85">
                  Founded as an intimate studio concept for discerning couples, our kitchen produces
                  only a select number of multi-tier celebrations each weekend. By limiting volume,
                  each sponge is baked within 48 hours of service, filled in small chilled batches,
                  and dressed by hand right up to delivery.
                </p>
              </div>

              <div className="border-t border-[#E8D7B9] pt-8">
                <h2 className="font-serif text-3xl font-medium text-[#282525]">
                  Ingredients & Craftsmanship
                </h2>
                <p className="mt-4 text-base md:text-[17px] leading-[1.75] text-[#282525]/85">
                  We work exclusively with cultured high-fat butter, stone-milled pastry flour,
                  Madagascar vanilla pods, European-style dark couverture chocolate, and seasonal
                  fruit reductions cooked gently in copper pans—avoiding overly sweet commercial
                  icings in favor of feather-light Swiss meringue buttercream.
                </p>
              </div>

              <div className="border-t border-[#E8D7B9] pt-8">
                <h2 className="font-serif text-3xl font-medium text-[#282525]">
                  Consultations & Custom Design
                </h2>
                <p className="mt-4 text-base md:text-[17px] leading-[1.75] text-[#282525]/85">
                  Custom commissions typically begin four to nine months before your celebration.
                  From your floral swatches, invitation typography, and venue lighting, we compose a
                  tailored sketch and tasting flight before sculpting your final centerpiece.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('/order')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#282525] px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3d3838]"
                  >
                    Try the Mock Cake Configurator
                  </button>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ATELIER_STORY_IMAGES.map((item, idx) => (
                <Reveal key={item.src} delayMs={idx * 75}>
                  <figure className="rounded-xl border border-[#E8D7B9] bg-[#FAF7F0] p-4">
                    <FramedCakeImage
                      src={item.src}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      frameClassName="mx-auto w-full max-w-[290px] aspect-[3/4] rounded-lg border border-[#E8D7B9]/60"
                    />
                    <figcaption className="mt-4 px-1">
                      <p className="font-serif text-xl font-medium text-[#282525]">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#6F5F51]">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Placeholder Contact Information & Validated Inquiry Form */}
      <section className="bg-[#FAF7F0] py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Placeholders */}
            <Reveal className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E8D7B9] bg-white p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
                  Placeholder Studio Directory
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#282525]">
                  Atelier Contact Details
                </h2>
                <p className="mt-3 text-base text-[#6F5F51]">
                  Unpublished draft notice: all studio details below are clearly marked
                  placeholders and do not represent a live storefront.
                </p>

                <dl className="mt-8 space-y-6 border-t border-[#E8D7B9] pt-6">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-[#282525]">
                        Location (Placeholder)
                      </dt>
                      <dd className="mt-0.5 text-base text-[#6F5F51]">
                        [Placeholder Suite 100 · Atelier Boulevard, Sample City, ST 00000]
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-[#282525]">
                        Consultation Hours (Placeholder)
                      </dt>
                      <dd className="mt-0.5 text-base text-[#6F5F51]">
                        [Placeholder Hours: Tuesday – Saturday, 10:00 AM – 6:00 PM by Appointment]
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-[#282525]">Phone (Placeholder)</dt>
                      <dd className="mt-0.5 text-base tabular-nums text-[#6F5F51]">
                        [Placeholder Phone: (000) 000-0000]
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-[#282525]">Email (Placeholder)</dt>
                      <dd className="mt-0.5 text-base text-[#6F5F51]">
                        [Placeholder Email: concierge@example-atelier.invalid]
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 border-t border-[#E8D7B9] pt-6">
                  <p className="text-sm font-semibold text-[#282525]">
                    Social Links (Placeholders)
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {['Instagram Placeholder', 'Pinterest Placeholder', 'Journal Placeholder'].map(
                      (label) => (
                        <button
                          key={label}
                          type="button"
                          onClick={() =>
                            setSocialNotice(
                              `${label} is a non-connected placeholder link for this unpublished draft.`
                            )
                          }
                          className="min-h-[40px] rounded-full border border-[#E8D7B9] bg-[#FAF7F0] px-4 py-1.5 text-sm font-medium text-[#282525] transition-colors hover:border-[#B76E79]"
                        >
                          {label}
                        </button>
                      )
                    )}
                  </div>
                  {socialNotice && (
                    <p
                      role="status"
                      className="mt-3 rounded-lg bg-[#FAF7F0] border border-[#E8D7B9] px-3.5 py-2.5 text-sm text-[#6F5F51]"
                    >
                      {socialNotice}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Demonstration Inquiry Form */}
            <Reveal className="lg:col-span-7" delayMs={80}>
              <div className="rounded-2xl border border-[#E8D7B9] bg-white p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
                  Demonstration Inquiry Form
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#282525]">
                  Request a Sample Consultation
                </h2>
                <p className="mt-2 text-base text-[#6F5F51]">
                  All fields are validated interactively. Submitting displays a confirmation notice
                  only—nothing is transmitted or stored.
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-8 rounded-xl border border-[#B76E79]/50 bg-[#FAF7F0] p-6 sm:p-8"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#964E59]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-[#282525]">
                          Demonstration Inquiry Validated
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-[#282525]/85">
                          Thank you, <span className="font-semibold">{form.name}</span>.{' '}
                          <strong>
                            This demonstration form does not send or store the inquiry.
                          </strong>{' '}
                          No personal data was transmitted, saved, or booked.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#282525] px-6 py-2 text-sm font-medium text-white hover:bg-[#3d3838]"
                          >
                            Reset Demonstration Form
                          </button>
                          <button
                            type="button"
                            onClick={() => onNavigate('/order')}
                            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#B76E79] bg-white px-6 py-2 text-sm font-medium text-[#282525] hover:bg-[#FAF7F0]"
                          >
                            Open Cake Configurator
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Full Name <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                          placeholder="e.g., Claire Vance"
                          className="mt-1.5 w-full min-h-[46px] rounded-lg border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] placeholder:text-[#6F5F51]/60 focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.name && (
                          <p
                            id="inquiry-name-error"
                            className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Email Address <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                          placeholder="claire@example.com"
                          className="mt-1.5 w-full min-h-[46px] rounded-lg border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] placeholder:text-[#6F5F51]/60 focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.email && (
                          <p
                            id="inquiry-email-error"
                            className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Phone Number <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
                          placeholder="(555) 234-5678"
                          className="mt-1.5 w-full min-h-[46px] rounded-lg border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] placeholder:text-[#6F5F51]/60 focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.phone && (
                          <p
                            id="inquiry-phone-error"
                            className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-date"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Wedding Date <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="inquiry-date"
                          type="date"
                          value={form.weddingDate}
                          onChange={(e) => handleFieldChange('weddingDate', e.target.value)}
                          aria-invalid={Boolean(errors.weddingDate)}
                          aria-describedby={errors.weddingDate ? 'inquiry-date-error' : undefined}
                          className="mt-1.5 w-full min-h-[46px] rounded-lg border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.weddingDate && (
                          <p
                            id="inquiry-date-error"
                            className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.weddingDate}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-sm font-medium text-[#282525]"
                      >
                        Celebration Details & Vision <span className="text-[#964E59]">*</span>
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                        placeholder="Share your venue atmosphere, estimated guest count, floral palette, or flavor inspirations..."
                        className="mt-1.5 w-full rounded-lg border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-3 text-base text-[#282525] placeholder:text-[#6F5F51]/60 focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                      />
                      {errors.message && (
                        <p
                          id="inquiry-message-error"
                          className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-sm text-[#6F5F51]">
                        Demonstration only — no message is sent or stored.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#282525] px-8 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#3d3838] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-2"
                      >
                        Validate Demo Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
