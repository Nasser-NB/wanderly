import Icon from "./Icon.jsx";

function formatDate(date) {
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function ExpeditionOverview({ booking, destination }) {
  const startDate = new Date(booking.travelDate + 'T00:00:00');
  const endDate = new Date(booking.travelDate + 'T00:00:00');
  endDate.setDate(endDate.getDate() + Number(booking.days) - 1);

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon name="travel_explore" className="text-primary" />
          <h2 className="text-headline-md">Expedition Overview</h2>
        </div>
        <span className="rounded-full bg-tertiary px-3 py-1 text-label-md text-primary">
          {booking.days} Days
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="relative h-56 overflow-hidden rounded-xl md:h-full">
          <img src={destination.image} alt={destination.name} className="h-full w-full object-cover" />
          <span className="absolute bottom-3 left-3 flex items-center gap-1 text-label-md text-white">
            <Icon name="location_on" size={16} />
            {destination.region}, {destination.country}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <p className="text-label-md text-neutral uppercase">Expedition Route</p>
            <p className="mt-1 text-title-md">{booking.packageName}</p>
            <p className="mt-1 flex items-center gap-1 text-body-sm text-neutral">
              <Icon name="date_range" size={16} className="text-primary" />
              {formatDate(startDate)} – {formatDate(endDate)}
            </p>
          </div>

          {booking.accommodation && <p>{booking.accommodation}</p>}
          {booking.experiences?.length > 0 && <p>{booking.experiences.join(' · ')}</p>}
          <div className="rounded-xl bg-surface-low p-3">
            <p className="text-label-md text-neutral uppercase">Travelers</p>
            <p className="mt-1 flex items-center gap-2 text-title-md">
              <Icon name="group" size={20} className="text-primary" />
              {booking.guests} {booking.guests > 1 ? "Guests" : "Guest"}
            </p>
          </div>

          <div className="rounded-xl bg-surface-low p-3">
            <p className="text-label-md text-neutral uppercase">Travel Style</p>
            <p className="mt-1 flex items-start gap-2 text-body-sm">
              <Icon name="explore" size={18} className="text-primary" />
              {booking.pace || destination.style}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExpeditionOverview;
