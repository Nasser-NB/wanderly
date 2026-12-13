import { Link } from "react-router";
import Icon from "./Icon.jsx";
import SimilarDestinationCard from "./SimilarDestinationCard.jsx";

function SimilarDestinations({ destinations }) {
  return (
    <section className="mt-16 bg-surface-low py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-label-md text-neutral uppercase">Curated Alternatives</p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg">Explore Similar Destinations</h2>
          </div>
          <Link to="/destinations" className="flex items-center gap-1 text-label-lg text-primary hover:underline">
            Explore All Destinations
            <Icon name="arrow_forward" size={18} />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {destinations.map((item) => (
            <SimilarDestinationCard
              key={item.id}
              image={item.image}
              location={`${item.region}, ${item.country}`}
              rating={item.rating}
              title={item.name}
              text={item.description}
              price={`$${item.price.toLocaleString()}`}
              link={`/destinations/${item.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SimilarDestinations;
