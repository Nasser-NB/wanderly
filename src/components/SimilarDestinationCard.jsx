import { Link } from "react-router";
import Icon from "./Icon.jsx";

function SimilarDestinationCard({ image, location, rating, title, text, price, link }) {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md">
      <div>
        <div className="relative h-56 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded bg-secondary/80 px-2 py-1 text-label-md text-white">
            {location}
          </span>
          <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-white px-2 py-1 text-label-md">
            <Icon name="star" size={14} filled={true} className="text-star" />
            {rating}
          </span>
        </div>

        <div className="p-4">
          <h3 className="text-title-md">{title}</h3>
          <p className="mt-1 text-body-sm text-neutral">{text}</p>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 pt-0">
        <div>
          <p className="text-body-sm text-neutral">From</p>
          <p className="text-title-md">{price}</p>
        </div>
        <Link
          to={link}
          className="rounded-xl bg-surface-container px-4 py-2 text-label-md transition hover:bg-primary hover:text-white"
        >
          Discover Escape
        </Link>
      </div>
    </div>
  );
}

export default SimilarDestinationCard;
