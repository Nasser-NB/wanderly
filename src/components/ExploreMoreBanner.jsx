import { Link } from "react-router";

function ExploreMoreBanner() {
  return (
    <section className="mt-16 bg-surface-low py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 md:flex-row md:items-center lg:px-12">
        <div>
          <h3 className="text-headline-sm">Curious about upcoming seasons?</h3>
          <p className="mt-1 text-neutral">
            Explore hand-curated adventures across Patagonia, Kyoto, and the Norwegian Fjords.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/destinations"
            className="rounded-xl bg-primary px-5 py-2 text-label-lg text-white transition hover:bg-primary-600"
          >
            Explore More Destinations
          </Link>
          <Link
            to="/"
            className="rounded-xl bg-white px-5 py-2 text-label-lg transition hover:bg-surface-container"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ExploreMoreBanner;
