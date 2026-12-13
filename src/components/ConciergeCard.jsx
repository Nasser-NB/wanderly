function ConciergeCard() {
  return (
    <section className="mt-6 rounded-2xl bg-surface-container p-6">
      <p className="text-label-md text-neutral uppercase">Plan Ahead</p>
      <h4 className="mt-1 text-headline-sm">Have Questions About Your Voyage?</h4>
      <p className="mt-2 text-body-sm text-neutral">
        Our dedicated European concierge desk operates around the clock for special requests, luggage handling, or private jet charters.
      </p>
      <a
        href="mailto:concierge@wanderlytravel.com"
        className="mt-4 block rounded-xl bg-white py-2 text-center text-label-lg transition hover:bg-primary hover:text-white"
      >
        Email Dedicated Concierge
      </a>
    </section>
  );
}

export default ConciergeCard;
