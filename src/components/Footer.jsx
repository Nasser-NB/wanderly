import Icon from "./Icon.jsx";

function Footer() {
  return (
    <footer className="bg-surface-low">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <Icon name="explore" size={28} className="text-primary" />
              <span className="font-heading text-headline-md">Wanderly</span>
            </div>
            <p className="mt-4 max-w-sm text-neutral">
              Crafting modern editorial adventures, coastal escapes, and unforgettable travel expeditions. Travel curated with clarity, passion, and effortless discovery.
            </p>

            <div className="mt-4 flex gap-2">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral transition hover:bg-primary hover:text-white">
                <Icon name="photo_camera" size={18} />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral transition hover:bg-primary hover:text-white">
                <Icon name="tag" size={18} />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral transition hover:bg-primary hover:text-white">
                <Icon name="public" size={18} />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral transition hover:bg-primary hover:text-white">
                <Icon name="smart_display" size={18} />
              </a>
            </div>

            <p className="mt-6 text-label-md text-neutral uppercase">24/7 Concierge Hotline</p>
            <p className="mt-1 text-title-md">+1 (800) 592-6337</p>
            <p className="text-body-sm text-neutral">support@wanderlytravel.com</p>
          </div>

          <div>
            <h3 className="text-title-md">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-3 text-neutral">
              <li><a href="#" className="hover:text-secondary">Destinations</a></li>
              <li><a href="#" className="hover:text-secondary">Curated Packages</a></li>
              <li><a href="#" className="hover:text-secondary">Custom Itinerary</a></li>
              <li><a href="#" className="hover:text-secondary">Special Offers</a></li>
              <li><a href="#" className="hover:text-secondary">Travel Guide</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-title-md">Company</h3>
            <ul className="mt-4 flex flex-col gap-3 text-neutral">
              <li><a href="#" className="hover:text-secondary">About Us</a></li>
              <li><a href="#" className="hover:text-secondary">Our Team</a></li>
              <li><a href="#" className="hover:text-secondary">Careers</a></li>
              <li><a href="#" className="hover:text-secondary">Press</a></li>
              <li><a href="#" className="hover:text-secondary">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-title-md">Support & Legal</h3>
            <ul className="mt-4 flex flex-col gap-3 text-neutral">
              <li><a href="#" className="hover:text-secondary">Contact Support</a></li>
              <li><a href="#" className="hover:text-secondary">FAQs</a></li>
              <li><a href="#" className="hover:text-secondary">Cancellation Policy</a></li>
              <li><a href="#" className="hover:text-secondary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-secondary">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-surface-high pt-6 md:flex-row">
          <p className="text-body-sm text-neutral">© 2025 Wanderly Travel Agency, Inc. All rights reserved.</p>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 rounded-full bg-surface-container px-3 py-1 text-label-md">
              <Icon name="payments" size={16} className="text-primary" />
              USD ($)
            </span>
            <span className="flex items-center gap-1 rounded-full bg-surface-container px-3 py-1 text-label-md">
              <Icon name="language" size={16} className="text-primary" />
              English (US)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
