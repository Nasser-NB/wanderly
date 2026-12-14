import Icon from "./Icon.jsx";
import FaqItem from "./FaqItem.jsx";

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-16">
      <div className="text-center">
        <p className="text-label-md text-primary uppercase">Clarity Before Departure</p>
        <h2 className="mt-1 text-headline-lg-mobile md:text-headline-lg">Frequently Asked Inquiries</h2>
        <p className="mt-2 text-neutral">
          Everything you need to know about our itinerary curation process, reservations, and traveler protection.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <FaqItem
          question="How do bespoke custom itineraries work?"
          answer="Our private journey designers start with a consultation to understand your pace, tastes, and culinary interests. Within 72 hours, we send you a detailed plan with private villa access, local dining experiences, and private transfers. You can ask for unlimited changes until every detail is right."
        />
        <div id="cancellation"><FaqItem
          question="What is your cancellation and flexibility policy?"
          answer="Standard curated trips can be cancelled or moved up to 30 days before departure, with full travel credit or refundable options minus small partner fees. Your custom quote always shows the cancellation rules for each partner upfront."
        /></div>
        <FaqItem
          question="Are commercial and chartered flights included?"
          answer="Yes. Our air concierge desk handles long-haul business class bookings, private island flights, and helicopter transfers, and connects them with local chauffeurs so your journey runs smoothly from start to finish."
        />
        <FaqItem
          question="How does comprehensive travel insurance operate?"
          answer="Every trip can include insurance from our partner, with Cancel For Any Reason coverage, emergency medical evacuation, and baggage protection. If something goes wrong, our 24/7 team files the claim for you."
        />
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-surface-container p-5 sm:flex-row sm:items-center">
        <div>
          <h4 className="text-title-md">Have a niche expedition question?</h4>
          <p className="text-body-sm text-neutral">Our senior curators are available for direct telephone appointments.</p>
        </div>
        <a
          href="tel:+18005926337"
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2 text-label-lg text-white transition hover:bg-primary-600"
        >
          <Icon name="phone_in_talk" size={20} />
          Schedule A Call
        </a>
      </div>
    </section>
  );
}

export default Faq;
