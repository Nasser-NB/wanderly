export default function CustomTravelSection() {
  return (
    <section aria-labelledby="custom-travel-title" className="mt-10 rounded-2xl bg-linear-to-br from-[#006b83] via-[#00758d] to-[#168aad] p-6 text-white shadow-md sm:p-10">
      <p className="font-label text-xs uppercase tracking-wider">Custom Travel Architecture</p>
      <h2 id="custom-travel-title" className="mt-4 text-3xl font-bold tracking-tight !text-white sm:text-4xl">
        Seeking a destination<br />off the traditional map?
      </h2>
      <p className="mt-4 max-w-2xl leading-7 text-white/90">
        Our destination scouts specialize in uncharted private itineraries from the Norwegian fjords to the high Altiplano. Let us design your custom journey.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href="mailto:support@wanderlytravel.com?subject=Bespoke%20travel%20request" className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 text-sm font-medium text-primary-800 hover:bg-primary-50">Start Bespoke Request <span aria-hidden="true">→</span></a>
        <a href="tel:+18005926337" className="rounded-xl bg-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/25">Speak with a Concierge</a>
      </div>
    </section>
  )
}
