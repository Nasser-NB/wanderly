import Icon from "./Icon.jsx";

function LocationCard({ location }) {
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(location.mapQuery)}&output=embed`;

  return (
    <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-title-md">
        <Icon name="map" size={22} className="text-primary" />
        Location Context
      </div>

      <iframe
        src={mapUrl}
        title={location.label}
        loading="lazy"
        className="mt-3 h-44 w-full rounded-xl border-0"
      ></iframe>

      <p className="mt-2 flex items-center gap-1 text-body-sm text-neutral">
        <Icon name="location_on" size={16} className="text-primary" />
        {location.label}
      </p>
    </div>
  );
}

export default LocationCard;
