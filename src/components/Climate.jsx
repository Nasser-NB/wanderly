import Icon from "./Icon.jsx";
import ClimateCard from "./ClimateCard.jsx";

function Climate({ climate, season }) {
  return (
    <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Icon name="partly_cloudy_day" className="text-primary" />
          <h2 className="text-headline-md">Seasonal Climate & Travel Rhythm</h2>
        </div>
        <span className="self-start rounded-full bg-tertiary px-3 py-1 text-label-md text-primary sm:self-auto">
          Prime: {season}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {climate.map((item) => (
          <ClimateCard
            key={item.period}
            period={item.period}
            summary={item.summary}
            notes={item.transportNotes}
            isBest={item.period === season}
          />
        ))}
      </div>
    </section>
  );
}

export default Climate;
