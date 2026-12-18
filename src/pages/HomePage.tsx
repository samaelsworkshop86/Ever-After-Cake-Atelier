import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AtelierImage } from '../components/AtelierImage';
import { FramedCakeImage } from '../components/FramedCakeImage';
import { Reveal } from '../components/Reveal';
import type { AppRoute } from '../utils/router';

interface HomePageProps {
  onNavigate: (route: AppRoute, query?: Record<string, string>) => void;
}

const FEATURED_DESIGNS = [
  {
    id: 'classic-romance',
    title: 'Classic Romance',
    category: 'Classic',
    image: '/images/wedding-cakes/07-draped-ivory-blush-cake.jpg',
    alt: 'Three-tier couture wedding cake with draped ivory fondant swags and blush garden roses',
    description:
      'Sculpted silk-pleated draping, delicate pearl trim, and soft blush-ivory garden roses balanced on a silver heirloom stand.',
  },
  {
    id: 'rustic-wedding',
    title: 'Rustic Wedding',
    category: 'Rustic',
    image: '/images/wedding-cakes/03-rustic-sunflower-naked-cake.jpg',
    alt: 'Three-tier semi-naked rustic wedding cake decorated with golden sunflowers, daisies, and wild lavender',
    description:
      'Feather-light sponge veiled in Swiss meringue buttercream, resting on natural timber with sunlit sunflowers and meadow blooms.',
  },
  {
    id: 'fairytale-fantasy',
    title: 'Fairytale Fantasy',
    category: 'Fantasy',
    image: '/images/wedding-cakes/15-fairytale-castle-cake-night.jpg',
    alt: 'Illuminated ivory and gold fairytale castle wedding cake framed by garden roses against a starry backdrop',
    description:
      'Hand-built architectural turrets, gilded archways, and warm ambient illumination crafted for unforgettable grand evening receptions.',
  },
];

const CRAFTSMANSHIP_PHOTOS = [
  {
    src: '/images/wedding-cakes/02-blush-rose-three-tier-baker.jpg',
    alt: 'Cake artist placing blush and ivory roses onto a three-tier wedding cake with piped scrollwork',
    title: 'Botanical Composition',
    caption: 'Organic and hand-wired blooms positioned for balanced silhouette from every angle.',
  },
  {
    src: '/images/wedding-cakes/06-baker-piping-rosette-cake.jpg',
    alt: 'Pastry chef piping creamy buttercream rosettes onto a round ivory wedding cake',
    title: 'Hand-Piped Swiss Meringue',
    caption: 'Silky, low-sweetness buttercream piped fresh to order for crisp petal definition.',
  },
  {
    src: '/images/wedding-cakes/12-baker-piping-white-rose-cake.jpg',
    alt: 'Baker piping buttercream detail onto a two-tier textured white wedding cake with white roses',
    title: 'Sculptural Finishes',
    caption: 'From combed ivory texture to smooth porcelain fondant, every surface is hand-troweled.',
  },
  {
    src: '/images/wedding-cakes/25-baker-finishing-ivory-floral-cake.jpg',
    alt: 'Pastry chef gently placing white flowers atop a textured ivory two-tier wedding cake',
    title: 'Quiet Studio Precision',
    caption: 'Small-batch production ensures undivided focus on structural stability and flavor harmony.',
  },
];

const WHY_CHOOSE_PILLARS = [
  {
    title: 'Couture Architectural Proportions',
    body: 'Every tier height, spacing, and floral sweep is sketched to match your reception architecture and linen palette.',
  },
  {
    title: 'Single-Origin & Seasonal Ingredients',
    body: 'Cultured European-style butter, Madagascar vanilla pods, Valrhona-grade couverture, and real orchard fruit compotes.',
  },
  {
    title: 'Guided Mock-Ordering Experience',
    body: 'Preview silhouettes, explore 10 curated themes, and review transparent demonstration pricing before any consultation.',
  },
];

const DEMO_TESTIMONIALS = [
  {
    quote:
      'Seeing the draped ivory and blush proportions alongside the flavor pairings made our tasting effortless. Every guest asked about the lemon elderflower sponge.',
    couple: 'Claire & Julian Vance',
    detail: 'Sample Estate Reception · Classic Romance',
  },
  {
    quote:
      'Our barn meadow celebration needed something warm yet refined. The semi-naked sunflower tiers held up gracefully through a warm golden-hour courtyard toast.',
    couple: 'Hannah & Mateo Brooks',
    detail: 'Sample Vineyard Wedding · Rustic Wedding',
  },
  {
    quote:
      'The sculpted fairytale castle centerpiece brought a gasp when the ballroom doors opened—and tasted just as extraordinary as it looked.',
    couple: 'Elena & Thomas Sinclair',
    detail: 'Sample Evening Gala · Fairytale Fantasy',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroOffset, setHeroOffset] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      const y = Math.min(window.scrollY, 600);
      setHeroOffset(y * 0.08);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="page-fade-enter">
      {/* Split Cinematic Hero matching approved mockup */}
      <section
        aria-label="Hero showcase"
        className="relative grid grid-cols-1 lg:grid-cols-[55%_45%] bg-[#FAF7F0] border-b border-[#E8D7B9]"
      >
        {/* Left Ivory Column */}
        <div className="flex flex-col justify-between px-6 pt-6 pb-10 md:px-12 md:pt-28 lg:pt-32 md:pb-12 lg:pl-14 lg:pr-12 xl:pl-20">
          <div className="my-auto max-w-[580px]">
            <div className="w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[420px]">
              <svg
                role="img"
                aria-label="Ever After Cake Atelier"
                viewBox="0 0 420 142"
                className="block h-auto w-full"
              >
                <text
                  x="2"
                  y="76"
                  fontSize="80"
                  fill="#282525"
                  className="font-cursive"
                >
                  Ever After
                </text>
                <path
                  d="M 4 101 C 95 95, 195 107, 344 100"
                  fill="none"
                  stroke="#B76E79"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <text
                  x="4"
                  y="130"
                  fontSize="16"
                  fontWeight="600"
                  letterSpacing="6.5"
                  fill="#964E59"
                  className="font-serif"
                >
                  CAKE ATELIER
                </text>
              </svg>
            </div>

            <h1 className="mt-3 font-serif text-[2.5rem] sm:text-[3.35rem] lg:text-[4rem] font-medium leading-[1.03] tracking-tight text-[#282525] text-balance">
              Wedding cakes, composed like couture.
            </h1>

            <p className="mt-4 max-w-[33rem] text-[17px] md:text-[18px] leading-[1.65] text-[#282525]/85">
              Bespoke designs, hand-finished detail, and a guided mock-ordering experience — from
              first sketch to the final rose.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#282525] px-8 py-3 text-[15px] font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3b3636] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F0] whitespace-nowrap"
              >
                Explore Our Cakes
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/order')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#B76E79] bg-white px-8 py-3 text-[15px] font-medium text-[#282525] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF7F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F0] whitespace-nowrap"
              >
                Start Your Order
              </button>
            </div>

            <p className="mt-7 text-[15px] text-[#6F5F51]">
              Custom consultations <span aria-hidden="true">·</span> Demonstration pricing{' '}
              <span aria-hidden="true">·</span> 36-design gallery
            </p>

            {/* Three Featured Preview Strip matching mockup */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
              {FEATURED_DESIGNS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate('/order', { theme: item.id })}
                  className="group relative overflow-hidden rounded-[2px] border border-[#E8D7B9] bg-[#282525] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]"
                >
                  <FramedCakeImage
                    src={item.image}
                    alt={item.alt}
                    eager
                    fallbackTitle={item.title}
                    frameClassName="aspect-[16/10] w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#282525]/85 via-[#282525]/15 to-transparent"
                  />
                  <span className="absolute bottom-2 left-2.5 right-2.5 z-30 text-xs sm:text-[13px] font-medium text-white drop-shadow-sm truncate">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Hero Photo Column */}
        <div className="relative min-h-[440px] sm:min-h-[560px] lg:min-h-[760px] overflow-hidden border-t lg:border-t-0 lg:border-l-[2px] border-[#E8D7B9] bg-[#E8D7B9]/30">
          <div
            className="h-full w-full"
            style={{
              transform: heroOffset ? `translate3d(0, ${heroOffset}px, 0) scale(1.03)` : undefined,
            }}
          >
            <AtelierImage
              src="/images/wedding-cakes/01-hero-ivory-rose-baker-piping.jpg"
              alt="Pastry chef piping delicate ivory scroll filigree onto a three-tier wedding cake adorned with cream roses"
              eager
              fallbackTitle="Ever After Cake Atelier"
              className="h-full w-full object-cover object-top"
            />
          </div>
          {/* Subtle top gradient scrim for white header nav contrast on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#282525]/55 via-[#282525]/20 to-transparent"
          />
        </div>
      </section>

      {/* Featured Designs Showcase */}
      <section className="bg-white py-20 md:py-24 border-b border-[#E8D7B9]/70">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
                  Signature Collections
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#282525] text-balance">
                  Three Distinct Expressions of Celebration
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="inline-flex items-center gap-2 self-start md:self-auto text-[15px] font-medium text-[#282525] underline decoration-[#B76E79] underline-offset-4 hover:text-[#964E59] transition-colors"
              >
                <span>View all 36 designs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {FEATURED_DESIGNS.map((design, idx) => (
              <Reveal key={design.id} delayMs={idx * 80}>
                <article className="flex h-full flex-col rounded-xl border border-[#E8D7B9] bg-[#FAF7F0] p-6 transition-transform duration-200 hover:-translate-y-1">
                  <FramedCakeImage
                    src={design.image}
                    alt={design.alt}
                    fallbackTitle={design.title}
                    frameClassName="mx-auto w-full max-w-[290px] aspect-[3/4] rounded-lg border border-[#E8D7B9]/70"
                  />
                  <div className="mt-6 flex flex-1 flex-col">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#964E59]">
                      {design.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#282525]">
                      {design.title}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-[#282525]/80">
                      {design.description}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-[#E8D7B9]">
                      <button
                        type="button"
                        onClick={() => onNavigate('/order', { theme: design.id })}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#282525] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3d3838]"
                      >
                        Configure Style
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/gallery', { category: design.category })}
                        className="text-sm font-medium text-[#282525] hover:text-[#964E59] underline underline-offset-4 decoration-[#E8D7B9]"
                      >
                        In Gallery
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Behind-the-Scenes Craftsmanship */}
      <section className="bg-[#FAF7F0] py-20 md:py-24 border-b border-[#E8D7B9]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
                Why Choose Us
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-tight text-[#282525] text-balance">
                Crafted in Quiet Detail, Tier by Tier
              </h2>
              <p className="mt-5 text-[17px] leading-[1.7] text-[#282525]/85">
                Every wedding cake begins as a private architectural sketch—balancing delicate
                flavor pairings inside with hand-piped meringue, pleated silk textures, and
                botanical artistry outside.
              </p>

              <ul className="mt-8 space-y-6">
                {WHY_CHOOSE_PILLARS.map((pillar) => (
                  <li key={pillar.title} className="flex items-start gap-3.5">
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8C8C8]/50 text-[#964E59]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#282525]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-base leading-relaxed text-[#6F5F51]">
                        {pillar.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#B76E79] bg-white px-7 py-2.5 text-[15px] font-medium text-[#282525] transition-colors hover:bg-[#E8D7B9]/25"
                >
                  <span>Read Our Atelier Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CRAFTSMANSHIP_PHOTOS.map((photo, idx) => (
                <Reveal key={photo.src} delayMs={idx * 75}>
                  <figure className="rounded-xl border border-[#E8D7B9] bg-white p-4">
                    <FramedCakeImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={photo.title}
                      frameClassName="mx-auto w-full max-w-[290px] aspect-[3/4] rounded-lg border border-[#E8D7B9]/60"
                    />
                    <figcaption className="mt-4 px-1">
                      <p className="font-serif text-xl font-medium text-[#282525]">
                        {photo.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#6F5F51]">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Experience & Demonstration Testimonials */}
      <section className="bg-white py-20 md:py-24 border-b border-[#E8D7B9]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
                Demonstration Testimonials
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#282525] text-balance">
                Sample Stories from the Table
              </h2>
              <p className="mt-3 text-base text-[#6F5F51]">
                Illustrative demonstration testimonials showcasing how our tasting and custom-design
                process pairs with different wedding styles.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {DEMO_TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.couple} delayMs={idx * 80}>
                <blockquote className="flex h-full flex-col justify-between rounded-xl border border-[#E8D7B9] bg-[#FAF7F0] p-7">
                  <p className="font-serif text-xl italic leading-relaxed text-[#282525]">
                    “{item.quote}”
                  </p>
                  <footer className="mt-6 border-t border-[#E8D7B9] pt-4">
                    <p className="text-base font-medium text-[#282525]">{item.couple}</p>
                    <p className="mt-0.5 text-sm text-[#6F5F51]">{item.detail}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#E8D7B9]/35 py-20 md:py-24">
        <div className="mx-auto max-w-[960px] px-6 text-center md:px-12">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
              Begin Your Atelier Sketch
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#282525] text-balance">
              Compose a centerpiece worthy of your celebration.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-[#282525]/80">
              Browse all 36 bespoke wedding cake photographs in our curated gallery or step through
              our interactive mock-ordering configurator.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/order')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#282525] px-8 py-3 text-[15px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3d3838]"
              >
                Start Your Order
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#B76E79] bg-white px-8 py-3 text-[15px] font-medium text-[#282525] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF7F0]"
              >
                Explore Our Cakes
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
