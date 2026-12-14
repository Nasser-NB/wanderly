import { Link } from "react-router";
import Icon from "./Icon.jsx";
import PackageOptionCard from "./PackageOptionCard.jsx";

function Packages({ packages }) {
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon name="card_travel" className="text-primary" />
          <h2 className="text-headline-md">Available Curated Packages</h2>
        </div>
        <Link to="/packages" className="flex items-center gap-1 text-label-lg text-primary hover:underline">
          All Packages
          <Icon name="arrow_forward" size={18} />
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {packages.map((item) => (
          <PackageOptionCard
            key={item.id}
            image={item.image}
            tag={item.theme}
            duration={`${item.days} Days / ${item.nights} Nights`}
            departure={item.location}
            group={`Max ${item.maxGroupSize} guests`}
            title={item.name}
            text={item.description}
            price={`$${item.price.toLocaleString()}`}
            link={`/packages/${item.id}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Packages;
