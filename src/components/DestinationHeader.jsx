import { useState } from "react";
import Icon from "./Icon.jsx";

function DestinationHeader() {
  const [isFavorite, setIsFavorite] = useState(false);

  function handleFavoriteClick() {
    setIsFavorite(!isFavorite);
  }

  return (
    <section className="bg-surface-low py-6">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="flex items-center gap-1 text-label-md text-neutral">
          <Icon name="home" size={14} />
          <a href="#">Home</a>
          <Icon name="chevron_right" size={14} />
          <a href="#">Destinations</a>
          <Icon name="chevron_right" size={14} />
          <a href="#">Europe</a>
          <Icon name="chevron_right" size={14} />
          <a href="#">Italy</a>
          <Icon name="chevron_right" size={14} />
          <span className="text-secondary">Amalfi Coast</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-secondary-100 px-3 py-1 text-label-md">
            COASTAL & LUXURY ESCAPES
          </span>
          <span className="flex items-center gap-1 rounded-full bg-tertiary px-3 py-1 text-label-md">
            <Icon name="star" size={16} filled={true} className="text-star" />
            4.95 (340 reviews)
          </span>
          <span className="flex items-center gap-1 text-label-md text-neutral">
            <Icon name="location_on" size={16} className="text-primary" />
            Campania, Southern Italy
          </span>
        </div>

        <h1 className="mt-2 text-display-hero-mobile md:text-display-hero">Amalfi Coast, Italy</h1>

        <p className="mt-2 max-w-2xl text-body-lg text-neutral">
          Where sheer limestone cliffs plunge into cobalt Tyrrhenian waters, draped in lemon
          blossoms and timeless Mediterranean elegance.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={handleFavoriteClick} className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-label-lg shadow-sm ">
            <Icon name="favorite" size={20} filled={isFavorite} className="text-primary" />
            {isFavorite ? "Saved in Favorites" : "Save to Favorites"}
          </button>

          <button  className="flex items-center gap-2 rounded-xl  bg-white px-4 py-2 text-label-lg shadow-sm ">
            <Icon name="share" size={20} className="text-primary" />
            Share Itinerary
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-label-lg text-white hover:shadow-sm ">
            <Icon name="download" size={20} />
            Download Guide
          </button>
        </div>
      </div>
    </section>
  );
}

export default DestinationHeader;
