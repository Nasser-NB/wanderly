import Icon from "./Icon.jsx";

function ContactHero() {
  return (
    <section className="bg-linear-to-b from-surface-low to-surface pt-12 pb-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-label-md text-neutral uppercase shadow-sm">
            <Icon name="support_agent" size={16} className="text-primary" />
            Dedicated Travel Concierge
          </span>
          <h1 className="mt-4 text-display-hero-mobile md:text-display-hero">
            Let’s Plan Your <span className="text-primary italic">Next Journey</span>
          </h1>
          <p className="mt-3 max-w-xl text-body-lg text-neutral">
            Our travel designers are here to assist with tailored advice, custom bookings, and 24/7 global support. Start your expedition with bespoke guidance.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start rounded-2xl bg-white px-4 py-3 shadow-sm lg:self-auto">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-tertiary">
            <Icon name="public" size={22} className="text-primary" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-primary"></span>
          </div>
          <div>
            <p className="text-label-md text-neutral uppercase">Desk Availability</p>
            <p className="text-title-md">
              Online <span className="text-body-sm text-neutral">(Avg. 18 min reply)</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactHero;
