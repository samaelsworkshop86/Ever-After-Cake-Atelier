import type { AppRoute } from '../utils/router';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (route: AppRoute, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-[#E8D7B9] bg-[#FAF7F0] text-[#282525]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => handleLink('/', e)}
              className="inline-flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] rounded-sm"
            >
              <span className="font-cursive text-[2.35rem] leading-[0.95] text-[#282525]">
                Ever After
              </span>
              <span className="mt-1.5 h-[1px] w-28 bg-[#B76E79]/75" aria-hidden="true" />
              <span className="mt-1.5 font-serif text-[11px] font-semibold uppercase tracking-[0.28em] text-[#964E59]">
                CAKE ATELIER
              </span>
            </a>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#6F5F51]">
              Unpublished couture wedding cake showcase with a guided mock-ordering experience. No
              real bookings or payments are processed.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-serif text-xl font-semibold text-[#282525]">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-base">
              <li>
                <a
                  href="#/"
                  onClick={(e) => handleLink('/', e)}
                  className="text-[#6F5F51] hover:text-[#282525] transition-colors underline-offset-4 hover:underline"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/about"
                  onClick={(e) => handleLink('/about', e)}
                  className="text-[#6F5F51] hover:text-[#282525] transition-colors underline-offset-4 hover:underline"
                >
                  About & Contact
                </a>
              </li>
              <li>
                <a
                  href="#/order"
                  onClick={(e) => handleLink('/order', e)}
                  className="text-[#6F5F51] hover:text-[#282525] transition-colors underline-offset-4 hover:underline"
                >
                  Order (Mock Configurator)
                </a>
              </li>
              <li>
                <a
                  href="#/gallery"
                  onClick={(e) => handleLink('/gallery', e)}
                  className="text-[#6F5F51] hover:text-[#282525] transition-colors underline-offset-4 hover:underline"
                >
                  Gallery (36 Designs)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-serif text-xl font-semibold text-[#282525]">
              Atelier Placeholders
            </h2>
            <dl className="mt-4 space-y-2 text-base text-[#6F5F51]">
              <div>
                <dt className="inline font-medium text-[#282525]">Studio: </dt>
                <dd className="inline">[Placeholder Address · City, State]</dd>
              </div>
              <div>
                <dt className="inline font-medium text-[#282525]">Hours: </dt>
                <dd className="inline">[Placeholder Hours · Tue–Sat by Appt.]</dd>
              </div>
              <div>
                <dt className="inline font-medium text-[#282525]">Phone: </dt>
                <dd className="inline tabular-nums">[Placeholder (000) 000-0000]</dd>
              </div>
              <div>
                <dt className="inline font-medium text-[#282525]">Email: </dt>
                <dd className="inline">[Placeholder hello@example-atelier.invalid]</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E8D7B9] pt-8 text-sm text-[#6F5F51] sm:flex-row sm:items-center sm:justify-between">
          <p>Ever After Cake Atelier · Unpublished Draft Showcase</p>
          <p>Demonstration Pricing & Mock Ordering Only</p>
        </div>
      </div>
    </footer>
  );
}
