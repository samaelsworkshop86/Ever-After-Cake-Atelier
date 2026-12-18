import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { FramedCakeImage } from '../components/FramedCakeImage';
import {
  CAKE_SIZES,
  DECORATIVE_ELEMENTS,
  FILLING_OPTIONS,
  FLAVOR_OPTIONS,
  FROSTING_OPTIONS,
  GUEST_COUNTS,
  ORDER_THEMES,
  TIER_OPTIONS,
} from '../data/cakes';
import type { AppRoute } from '../utils/router';

interface OrderPageProps {
  initialThemeId?: string | null;
  onNavigate: (route: AppRoute, query?: Record<string, string>) => void;
}

interface CustomerContact {
  fullName: string;
  email: string;
  phone: string;
  venue: string;
}

type ContactErrors = Partial<Record<keyof CustomerContact | 'weddingDate', string>>;

const STEPS = [
  { id: 1, title: 'Date & Scale' },
  { id: 2, title: 'Flavors & Finish' },
  { id: 3, title: 'Aesthetic Theme' },
  { id: 4, title: 'Decor & Notes' },
  { id: 5, title: 'Review & Submit' },
];

export function OrderPage({ initialThemeId, onNavigate }: OrderPageProps) {
  const validInitialTheme = useMemo(() => {
    if (!initialThemeId) return ORDER_THEMES[0].id;
    return ORDER_THEMES.some((t) => t.id === initialThemeId)
      ? initialThemeId
      : ORDER_THEMES[0].id;
  }, [initialThemeId]);

  const [currentStep, setCurrentStep] = useState(1);
  const [weddingDate, setWeddingDate] = useState('');
  const [guestCountId, setGuestCountId] = useState(GUEST_COUNTS[1].id);
  const [cakeSizeId, setCakeSizeId] = useState(CAKE_SIZES[1].id);
  const [tierId, setTierId] = useState(TIER_OPTIONS[1].id);
  const [flavorId, setFlavorId] = useState(FLAVOR_OPTIONS[0].id);
  const [fillingId, setFillingId] = useState(FILLING_OPTIONS[1].id);
  const [frostingId, setFrostingId] = useState(FROSTING_OPTIONS[0].id);
  const [themeId, setThemeId] = useState(validInitialTheme);
  const [decorIds, setDecorIds] = useState<string[]>(['sugar-roses', 'pearl-borders']);
  const [specialInstructions, setSpecialInstructions] = useState('');

  const [contact, setContact] = useState<CustomerContact>({
    fullName: '',
    email: '',
    phone: '',
    venue: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [mockOrderRef, setMockOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialThemeId && ORDER_THEMES.some((t) => t.id === initialThemeId)) {
      setThemeId(initialThemeId);
    }
  }, [initialThemeId]);

  const selectedGuest = GUEST_COUNTS.find((g) => g.id === guestCountId) || GUEST_COUNTS[0];
  const selectedSize = CAKE_SIZES.find((s) => s.id === cakeSizeId) || CAKE_SIZES[0];
  const selectedTier = TIER_OPTIONS.find((t) => t.id === tierId) || TIER_OPTIONS[0];
  const selectedFlavor = FLAVOR_OPTIONS.find((f) => f.id === flavorId) || FLAVOR_OPTIONS[0];
  const selectedFilling = FILLING_OPTIONS.find((f) => f.id === fillingId) || FILLING_OPTIONS[0];
  const selectedFrosting = FROSTING_OPTIONS.find((f) => f.id === frostingId) || FROSTING_OPTIONS[0];
  const selectedTheme = ORDER_THEMES.find((t) => t.id === themeId) || ORDER_THEMES[0];
  const selectedDecors = DECORATIVE_ELEMENTS.filter((d) => decorIds.includes(d.id));

  const pricing = useMemo(() => {
    const baseAndScale =
      selectedSize.priceDelta + selectedTier.priceDelta + selectedGuest.priceDelta;
    const culinary =
      selectedFlavor.priceDelta + selectedFilling.priceDelta + selectedFrosting.priceDelta;
    const themeAndDecor =
      selectedTheme.surcharge + selectedDecors.reduce((sum, item) => sum + item.priceDelta, 0);
    const total = baseAndScale + culinary + themeAndDecor;
    return { baseAndScale, culinary, themeAndDecor, total };
  }, [
    selectedSize,
    selectedTier,
    selectedGuest,
    selectedFlavor,
    selectedFilling,
    selectedFrosting,
    selectedTheme,
    selectedDecors,
  ]);

  const validateWeddingDate = (dateValue: string): string | undefined => {
    if (!dateValue) {
      return 'Please select a wedding date to continue.';
    }
    const chosen = new Date(`${dateValue}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(chosen.getTime()) || chosen < today) {
      return 'Please choose today or a future celebration date.';
    }
    return undefined;
  };

  const validateContactFields = (): ContactErrors => {
    const next: ContactErrors = {};
    const dateErr = validateWeddingDate(weddingDate);
    if (dateErr) next.weddingDate = dateErr;

    if (!contact.fullName.trim() || contact.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!contact.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = contact.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (!contact.venue.trim() || contact.venue.trim().length < 3) {
      next.venue = 'Please enter your venue name or celebration city.';
    }
    return next;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      const dateErr = validateWeddingDate(weddingDate);
      if (dateErr) {
        setErrors((prev) => ({ ...prev, weddingDate: dateErr }));
        return;
      }
      setErrors((prev) => ({ ...prev, weddingDate: undefined }));
    }
    setCurrentStep((prev) => Math.min(STEPS.length, prev + 1));
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const handleStepClick = (targetStep: number) => {
    if (targetStep > 1) {
      const dateErr = validateWeddingDate(weddingDate);
      if (dateErr) {
        setErrors((prev) => ({ ...prev, weddingDate: dateErr }));
        setCurrentStep(1);
        return;
      }
    }
    setCurrentStep(targetStep);
  };

  const toggleDecor = (id: string) => {
    setDecorIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmitMockOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactFields();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.weddingDate && currentStep !== 1 && Object.keys(nextErrors).length === 1) {
        setCurrentStep(1);
      }
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setMockOrderRef(`DEMO-EA-${new Date().getFullYear()}-${randomCode}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartOver = () => {
    setMockOrderRef(null);
    setCurrentStep(1);
    setErrors({});
  };

  if (mockOrderRef) {
    return (
      <div className="page-fade-enter bg-[#FAF7F0] py-16 md:py-24">
        <div className="mx-auto max-w-[920px] px-6 md:px-12">
          <div className="rounded-2xl border border-[#E8D7B9] bg-white p-8 md:p-12 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8C8C8]/45 text-[#964E59]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
                  Mock Order Summary · Reference {mockOrderRef}
                </p>
                <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#282525]">
                  Your Cake Design Has Been Composed
                </h1>
              </div>
            </div>

            <div
              role="status"
              className="mt-6 rounded-xl border border-[#B76E79]/50 bg-[#FAF7F0] p-5 text-base leading-relaxed text-[#282525]"
            >
              <strong>Demonstration Notice:</strong> This is a demonstration only. No actual order
              or booking was placed, no personal data was stored or transmitted, and no payment was
              taken.
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
              <div className="md:col-span-5">
                <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-xl border border-[#E8D7B9] bg-[#FAF7F0] p-3">
                  <FramedCakeImage
                    src={selectedTheme.image}
                    alt={selectedTheme.imageAlt}
                    fallbackTitle={selectedTheme.name}
                    frameClassName="aspect-[3/4] w-full rounded-lg"
                  />
                  <p className="mt-3 text-center font-serif text-lg font-medium text-[#282525]">
                    {selectedTheme.name}
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#282525]">
                  Configured Specifications
                </h2>
                <dl className="divide-y divide-[#E8D7B9] border-y border-[#E8D7B9] text-base">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#6F5F51]">Client</dt>
                    <dd className="font-medium text-right text-[#282525]">{contact.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#6F5F51]">Wedding Date</dt>
                    <dd className="font-medium tabular-nums text-right text-[#282525]">
                      {weddingDate}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#6F5F51]">Venue / City</dt>
                    <dd className="font-medium text-right text-[#282525]">{contact.venue}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#6F5F51]">Scale & Tiers</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedGuest.label} · {selectedTier.label} ({selectedSize.label})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#6F5F51]">Flavor & Filling</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedFlavor.label} / {selectedFilling.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#6F5F51]">Frosting</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedFrosting.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#6F5F51]">Decorative Elements</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedDecors.length > 0
                        ? selectedDecors.map((d) => d.label).join(', ')
                        : 'None selected'}
                    </dd>
                  </div>
                  {specialInstructions.trim() && (
                    <div className="py-2.5">
                      <dt className="text-[#6F5F51]">Special Instructions</dt>
                      <dd className="mt-1 text-sm text-[#282525]">{specialInstructions}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 py-3 text-lg">
                    <dt className="font-serif font-semibold text-[#282525]">
                      Demonstration Pricing Total
                    </dt>
                    <dd className="font-semibold tabular-nums text-[#964E59]">
                      ${pricing.total.toLocaleString()} (Demo)
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#282525] px-7 py-2.5 text-sm font-medium text-white hover:bg-[#3d3838]"
                  >
                    Configure Another Mock Cake
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/gallery')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#B76E79] bg-white px-7 py-2.5 text-sm font-medium text-[#282525] hover:bg-[#FAF7F0]"
                  >
                    Explore 36-Design Gallery
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-fade-enter bg-[#FAF7F0] pb-20">
      {/* Header Banner */}
      <section className="border-b border-[#E8D7B9] bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
            Mock Ordering Configurator · Demonstration Pricing Only
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#282525] text-balance">
            Compose Your Wedding Cake
          </h1>
          <p className="mt-3 max-w-2xl text-[17px] text-[#6F5F51]">
            Step through our five-stage bespoke configurator to preview silhouettes, select flavors,
            and review live demonstration pricing. No live booking or payment occurs.
          </p>

          {/* Progress Stepper */}
          <nav aria-label="Order configurator progress" className="mt-8">
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
              {STEPS.map((step) => {
                const isCurrent = step.id === currentStep;
                const isDone = step.id < currentStep;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => handleStepClick(step.id)}
                      aria-current={isCurrent ? 'step' : undefined}
                      className={`flex w-full min-h-[48px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                        isCurrent
                          ? 'border-[#B76E79] bg-[#FAF7F0] text-[#282525] shadow-sm'
                          : isDone
                            ? 'border-[#E8D7B9] bg-white text-[#282525] hover:border-[#B76E79]/60'
                            : 'border-[#E8D7B9]/70 bg-white/60 text-[#6F5F51] hover:bg-white'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                          isCurrent
                            ? 'bg-[#282525] text-white'
                            : isDone
                              ? 'bg-[#E8C8C8]/65 text-[#964E59]'
                              : 'bg-[#FAF7F0] text-[#6F5F51] border border-[#E8D7B9]'
                        }`}
                      >
                        {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : step.id}
                      </span>
                      <span className="text-xs sm:text-sm font-medium truncate">{step.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Configurator + Live Preview */}
      <section className="mx-auto max-w-[1280px] px-6 pt-10 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Interactive Step Area */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[#E8D7B9] bg-white p-6 sm:p-8 md:p-10">
              {/* STEP 1: Date & Scale */}
              {currentStep === 1 && (
                <div className="space-y-8 page-fade-enter">
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#282525]">
                      01. Celebration Date & Scale
                    </h2>
                    <p className="mt-1.5 text-base text-[#6F5F51]">
                      Select your wedding date, estimated guest count, pan sizing, and tier height.
                    </p>
                  </div>

                  {/* Wedding Date */}
                  <div className="max-w-sm">
                    <label
                      htmlFor="order-wedding-date"
                      className="flex items-center gap-2 text-sm font-semibold text-[#282525]"
                    >
                      <Calendar className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
                      <span>Wedding Date *</span>
                    </label>
                    <input
                      id="order-wedding-date"
                      type="date"
                      value={weddingDate}
                      onChange={(e) => {
                        setWeddingDate(e.target.value);
                        if (errors.weddingDate) {
                          setErrors((prev) => ({
                            ...prev,
                            weddingDate: validateWeddingDate(e.target.value),
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.weddingDate)}
                      aria-describedby={errors.weddingDate ? 'order-date-error' : undefined}
                      className="mt-2 w-full min-h-[48px] rounded-xl border border-[#E8D7B9] bg-[#FAF7F0]/60 px-4 py-2.5 text-base text-[#282525] focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                    />
                    {errors.weddingDate && (
                      <p
                        id="order-date-error"
                        className="mt-2 flex items-center gap-1.5 text-sm text-[#964E59]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.weddingDate}</span>
                      </p>
                    )}
                  </div>

                  {/* Guest Count */}
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#964E59]">
                      Estimated Guest Count
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {GUEST_COUNTS.map((item) => {
                        const active = guestCountId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setGuestCountId(item.id)}
                            aria-pressed={active}
                            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                              active
                                ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                                : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                            }`}
                          >
                            <div>
                              <p className="font-serif text-xl font-medium text-[#282525]">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-sm text-[#6F5F51]">{item.detail}</p>
                            </div>
                            <p className="mt-3 text-sm font-medium tabular-nums text-[#964E59]">
                              {item.priceDelta === 0
                                ? 'Included in base'
                                : `+$${item.priceDelta} demo`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cake Size */}
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#964E59]">
                      Cake Size & Pan Diameters
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {CAKE_SIZES.map((item) => {
                        const active = cakeSizeId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCakeSizeId(item.id)}
                            aria-pressed={active}
                            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                              active
                                ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                                : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                            }`}
                          >
                            <div>
                              <p className="font-serif text-xl font-medium text-[#282525]">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-sm text-[#6F5F51]">{item.detail}</p>
                            </div>
                            <p className="mt-3 text-sm font-medium tabular-nums text-[#964E59]">
                              ${item.priceDelta} base demo
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tiers */}
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#964E59]">
                      Tier Count
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {TIER_OPTIONS.map((item) => {
                        const active = tierId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setTierId(item.id)}
                            aria-pressed={active}
                            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                              active
                                ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                                : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                            }`}
                          >
                            <div>
                              <p className="font-serif text-xl font-medium text-[#282525]">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-xs text-[#6F5F51]">{item.detail}</p>
                            </div>
                            <p className="mt-3 text-sm font-medium tabular-nums text-[#964E59]">
                              {item.priceDelta === 0 ? 'Standard' : `+$${item.priceDelta} demo`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Flavors, Filling & Frosting */}
              {currentStep === 2 && (
                <div className="space-y-8 page-fade-enter">
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#282525]">
                      02. Flavor, Filling & Frosting
                    </h2>
                    <p className="mt-1.5 text-base text-[#6F5F51]">
                      Pair your sponge foundation with house-cooked fillings and signature finishes.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#964E59]">
                      Sponge Flavor
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {FLAVOR_OPTIONS.map((item) => {
                        const active = flavorId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setFlavorId(item.id)}
                            aria-pressed={active}
                            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                              active
                                ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                                : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                            }`}
                          >
                            <div>
                              <p className="font-serif text-xl font-medium text-[#282525]">
                                {item.label}
                              </p>
                              <p className="mt-1 text-sm text-[#6F5F51]">{item.detail}</p>
                            </div>
                            <p className="mt-3 text-sm font-medium tabular-nums text-[#964E59]">
                              {item.priceDelta === 0 ? 'Included' : `+$${item.priceDelta} demo`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#964E59]">
                      Signature Filling
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {FILLING_OPTIONS.map((item) => {
                        const active = fillingId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setFillingId(item.id)}
                            aria-pressed={active}
                            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                              active
                                ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                                : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                            }`}
                          >
                            <div>
                              <p className="font-serif text-xl font-medium text-[#282525]">
                                {item.label}
                              </p>
                              <p className="mt-1 text-sm text-[#6F5F51]">{item.detail}</p>
                            </div>
                            <p className="mt-3 text-sm font-medium tabular-nums text-[#964E59]">
                              {item.priceDelta === 0 ? 'Included' : `+$${item.priceDelta} demo`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#964E59]">
                      Exterior Frosting
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {FROSTING_OPTIONS.map((item) => {
                        const active = frostingId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setFrostingId(item.id)}
                            aria-pressed={active}
                            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                              active
                                ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                                : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                            }`}
                          >
                            <div>
                              <p className="font-serif text-xl font-medium text-[#282525]">
                                {item.label}
                              </p>
                              <p className="mt-1 text-sm text-[#6F5F51]">{item.detail}</p>
                            </div>
                            <p className="mt-3 text-sm font-medium tabular-nums text-[#964E59]">
                              {item.priceDelta === 0 ? 'Included' : `+$${item.priceDelta} demo`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Aesthetic Theme (All 10 themes updating live preview) */}
              {currentStep === 3 && (
                <div className="space-y-6 page-fade-enter">
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#282525]">
                      03. Select Your Aesthetic Theme
                    </h2>
                    <p className="mt-1.5 text-base text-[#6F5F51]">
                      Choose from our 10 curated wedding cake silhouettes. Selecting a theme updates
                      your live atelier preview immediately.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {ORDER_THEMES.map((theme) => {
                      const active = themeId === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => setThemeId(theme.id)}
                          aria-pressed={active}
                          className={`group flex items-start gap-4 rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                            active
                              ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                              : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                          }`}
                        >
                          <FramedCakeImage
                            src={theme.image}
                            alt={theme.imageAlt}
                            fallbackTitle={theme.name}
                            frameClassName="w-20 aspect-[3/4] shrink-0 rounded-lg border border-[#E8D7B9]/80"
                            dropShadow={false}
                          />
                          <div className="flex flex-1 flex-col justify-between min-h-[112px]">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <p className="font-serif text-xl font-medium text-[#282525]">
                                  {theme.name}
                                </p>
                                {active && (
                                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#282525] text-white">
                                    <Check className="h-3 w-3" aria-hidden="true" />
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-sm leading-snug text-[#6F5F51]">
                                {theme.tagline}
                              </p>
                            </div>
                            <p className="mt-2 text-sm font-medium tabular-nums text-[#964E59]">
                              +${theme.surcharge} styling demo
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: Decorative Elements & Special Instructions */}
              {currentStep === 4 && (
                <div className="space-y-8 page-fade-enter">
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#282525]">
                      04. Decorative Elements & Notes
                    </h2>
                    <p className="mt-1.5 text-base text-[#6F5F51]">
                      Select any couture accents to layer onto your cake and include bespoke styling
                      or dietary notes.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {DECORATIVE_ELEMENTS.map((item) => {
                      const active = decorIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleDecor(item.id)}
                          aria-pressed={active}
                          className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                            active
                              ? 'border-[#B76E79] bg-[#FAF7F0] shadow-sm'
                              : 'border-[#E8D7B9] bg-white hover:border-[#B76E79]/50'
                          }`}
                        >
                          <div>
                            <p className="font-serif text-xl font-medium text-[#282525]">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-sm text-[#6F5F51]">{item.detail}</p>
                            <p className="mt-2 text-sm font-medium tabular-nums text-[#964E59]">
                              +${item.priceDelta} demo
                            </p>
                          </div>
                          <span
                            className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                              active
                                ? 'border-[#282525] bg-[#282525] text-white'
                                : 'border-[#E8D7B9] bg-white text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="order-special-notes"
                      className="block text-sm font-semibold text-[#282525]"
                    >
                      Special Instructions & Color Palette Notes (Optional)
                    </label>
                    <textarea
                      id="order-special-notes"
                      rows={4}
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      placeholder="Describe linen colors, monogram initials, nut-free preferences, or reception floral notes..."
                      className="mt-2 w-full rounded-xl border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-3 text-base text-[#282525] placeholder:text-[#6F5F51]/60 focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: Final Review & Customer Contact */}
              {currentStep === 5 && (
                <form onSubmit={handleSubmitMockOrder} noValidate className="space-y-8 page-fade-enter">
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#282525]">
                      05. Final Review & Mock Submission
                    </h2>
                    <p className="mt-1.5 text-base text-[#6F5F51]">
                      Verify your specifications and enter contact details below to generate a mock
                      confirmation summary.
                    </p>
                  </div>

                  {/* Review Recap */}
                  <div className="rounded-xl border border-[#E8D7B9] bg-[#FAF7F0] p-6">
                    <h3 className="font-serif text-2xl font-medium text-[#282525]">
                      Cake Specification Summary
                    </h3>
                    <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 text-sm">
                      <div>
                        <dt className="text-[#6F5F51]">Wedding Date</dt>
                        <dd className="font-medium tabular-nums text-[#282525]">
                          {weddingDate || 'Not selected'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6F5F51]">Scale & Tiers</dt>
                        <dd className="font-medium text-[#282525]">
                          {selectedGuest.label} · {selectedTier.label}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6F5F51]">Pan Sizing</dt>
                        <dd className="font-medium text-[#282525]">{selectedSize.label}</dd>
                      </div>
                      <div>
                        <dt className="text-[#6F5F51]">Theme</dt>
                        <dd className="font-medium text-[#282525]">{selectedTheme.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[#6F5F51]">Flavor & Filling</dt>
                        <dd className="font-medium text-[#282525]">
                          {selectedFlavor.label} + {selectedFilling.label}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6F5F51]">Frosting</dt>
                        <dd className="font-medium text-[#282525]">{selectedFrosting.label}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[#6F5F51]">Decorative Elements</dt>
                        <dd className="font-medium text-[#282525]">
                          {selectedDecors.length > 0
                            ? selectedDecors.map((d) => d.label).join(' · ')
                            : 'None selected'}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Customer Contact Fields */}
                  <div className="space-y-5">
                    <h3 className="font-serif text-2xl font-medium text-[#282525]">
                      Couple Contact Details (Demonstration Only)
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-name"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Full Name <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          value={contact.fullName}
                          onChange={(e) => {
                            setContact((prev) => ({ ...prev, fullName: e.target.value }));
                            if (errors.fullName) {
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.fullName)}
                          placeholder="e.g., Elena Sinclair"
                          className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]">
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="order-email"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Email Address <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="order-email"
                          type="email"
                          value={contact.email}
                          onChange={(e) => {
                            setContact((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.email)}
                          placeholder="elena@example.com"
                          className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]">
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-phone"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Phone Number <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="order-phone"
                          type="tel"
                          value={contact.phone}
                          onChange={(e) => {
                            setContact((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          placeholder="(555) 890-1234"
                          className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]">
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="order-venue"
                          className="block text-sm font-medium text-[#282525]"
                        >
                          Reception Venue / City <span className="text-[#964E59]">*</span>
                        </label>
                        <input
                          id="order-venue"
                          type="text"
                          value={contact.venue}
                          onChange={(e) => {
                            setContact((prev) => ({ ...prev, venue: e.target.value }));
                            if (errors.venue) {
                              setErrors((prev) => ({ ...prev, venue: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.venue)}
                          placeholder="e.g., Conservatory Gardens, Napa"
                          className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#E8D7B9] bg-[#FAF7F0]/50 px-4 py-2.5 text-base text-[#282525] focus:border-[#B76E79] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]/40"
                        />
                        {errors.venue && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#964E59]">
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{errors.venue}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {errors.weddingDate && (
                      <p className="flex items-center gap-1.5 text-sm text-[#964E59]">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Step 1 Date Error: {errors.weddingDate}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#E8D7B9] pt-6">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#E8D7B9] bg-white px-6 py-2.5 text-sm font-medium text-[#282525] hover:border-[#B76E79]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#282525] px-8 py-3 text-[15px] font-medium text-white shadow-sm transition-colors hover:bg-[#3d3838] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-2"
                    >
                      Submit Mock Order
                    </button>
                  </div>
                </form>
              )}

              {/* Step Footer Navigation for Steps 1–4 */}
              {currentStep < 5 && (
                <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#E8D7B9] pt-6">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={currentStep === 1}
                    className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium transition-colors ${
                      currentStep === 1
                        ? 'cursor-not-allowed border-[#E8D7B9]/50 text-[#6F5F51]/40'
                        : 'border-[#E8D7B9] bg-white text-[#282525] hover:border-[#B76E79]'
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#282525] px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3d3838]"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Live Preview & Demonstration Pricing Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#E8D7B9] bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#964E59]">
                  Live Cake Preview
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-[#6F5F51]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B76E79]" aria-hidden="true" />
                  <span>{selectedTheme.name}</span>
                </span>
              </div>

              <div className="mt-4 mx-auto w-full max-w-[280px] overflow-hidden rounded-xl border border-[#E8D7B9] bg-[#FAF7F0] p-2.5">
                <div key={selectedTheme.id} className="page-fade-enter">
                  <FramedCakeImage
                    src={selectedTheme.image}
                    alt={selectedTheme.imageAlt}
                    fallbackTitle={selectedTheme.name}
                    frameClassName="aspect-[3/4] w-full rounded-lg"
                  />
                </div>
              </div>

              <p className="mt-3 text-center text-sm text-[#6F5F51]">{selectedTheme.tagline}</p>

              {/* Live Summary */}
              <div className="mt-6 border-t border-[#E8D7B9] pt-5">
                <h2 className="font-serif text-xl font-medium text-[#282525]">
                  Demonstration Summary
                </h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6F5F51]">Wedding Date</dt>
                    <dd className="font-medium tabular-nums text-[#282525]">
                      {weddingDate || 'Select date'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6F5F51]">Scale & Tiers</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedTier.label} · {selectedGuest.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6F5F51]">Flavor</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedFlavor.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6F5F51]">Filling</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedFilling.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6F5F51]">Frosting</dt>
                    <dd className="font-medium text-right text-[#282525]">
                      {selectedFrosting.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6F5F51]">Decor Accents</dt>
                    <dd className="font-medium tabular-nums text-right text-[#282525]">
                      {selectedDecors.length} selected
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Demonstration Pricing Breakdown */}
              <div className="mt-5 rounded-xl bg-[#FAF7F0] border border-[#E8D7B9] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#964E59]">
                  Demonstration Pricing
                </p>
                <div className="mt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6F5F51]">
                    <span>Size, Tiers & Guests</span>
                    <span className="tabular-nums font-medium text-[#282525]">
                      ${pricing.baseAndScale.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6F5F51]">
                    <span>Flavor, Filling & Frosting</span>
                    <span className="tabular-nums font-medium text-[#282525]">
                      ${pricing.culinary.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6F5F51]">
                    <span>Theme & Decor Elements</span>
                    <span className="tabular-nums font-medium text-[#282525]">
                      ${pricing.themeAndDecor.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between border-t border-[#E8D7B9] pt-2.5">
                    <span className="font-serif text-lg font-semibold text-[#282525]">
                      Estimated Total
                    </span>
                    <span className="text-xl font-semibold tabular-nums text-[#964E59]">
                      ${pricing.total.toLocaleString()}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#6F5F51]">
                  Illustrative demonstration pricing only. No payment is collected.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
