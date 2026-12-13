import { Link } from "react-router";
import Icon from "./Icon.jsx";

function PackageOptionCard({ image, tag, duration, departure, group, title, text, price, link }) {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md">
      <div>
        <div className="relative h-52 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-label-md">
            {tag}
          </span>
          <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded bg-secondary/80 px-2 py-1 text-label-md text-white">
            <Icon name="schedule" size={16} />
            {duration}
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 text-label-md text-neutral">
            <span className="flex items-center gap-1">
              <Icon name="flight_takeoff" size={16} className="text-primary" />
              {departure}
            </span>
            <span>•</span>
            <span className="text-primary">{group}</span>
          </div>
          <h3 className="mt-2 text-title-md">{title}</h3>
          <p className="mt-1 text-body-sm text-neutral">{text}</p>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 pt-0">
        <div>
          <p className="text-body-sm text-neutral">From</p>
          <p className="text-price-display">
            {price} <span className="text-body-sm text-neutral">/ person</span>
          </p>
        </div>
        <Link to={link} className="rounded-xl bg-primary px-4 py-2 text-label-lg text-white transition hover:bg-primary-600">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default PackageOptionCard;
