import Icon from "./Icon.jsx";
import ClimateRow from "./ClimateRow.jsx";

function Climate() {
  return (
    <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Icon name="partly_cloudy_day" className="text-primary" />
          <h2 className="text-headline-md">Seasonal Climate & Travel Rhythm</h2>
        </div>
        <span className="self-start rounded-full bg-tertiary px-3 py-1 text-label-md text-primary sm:self-auto">
          Prime: May – Jun & Sep – Oct
        </span>
      </div>

      <p className="mt-4 text-neutral">
        Spring brings blooming bougainvillea and comfortable hiking temperatures, while September and October offer balmy sea water and gentler crowd densities.
      </p>

      <div className="mt-4 overflow-x-auto">
        <div className="min-w-140">
          <div className="grid grid-cols-6 pb-2 text-center text-label-md text-neutral">
            <div className="text-left">Metric</div>
            <div>Apr – May</div>
            <div className="text-primary">Jun</div>
            <div>Jul – Aug</div>
            <div className="text-primary">Sep – Oct</div>
            <div>Nov – Mar</div>
          </div>

          <div className="flex flex-col gap-2">
            <ClimateRow
              icon="thermostat"
              label="Avg Air Temp"
              apr="21°C / 70°F"
              jun="26°C / 79°F"
              jul="31°C / 88°F"
              sep="24°C / 75°F"
              nov="14°C / 57°F"
            />
            <ClimateRow
              icon="water"
              label="Sea Temp"
              apr="18°C / 64°F"
              jun="23°C / 73°F"
              jul="26°C / 79°F"
              sep="24°C / 75°F"
              nov="16°C / 61°F"
            />
            <ClimateRow
              icon="groups"
              label="Crowd Level"
              apr="Moderate"
              jun="Vibrant"
              jul="Peak High"
              sep="Ideal"
              nov="Quiet"
            />
            <ClimateRow
              icon="sailing"
              label="Ferries / Boats"
              apr="Regular"
              jun="Full Fleet"
              jul="Full Fleet"
              sep="Full Fleet"
              nov="Reduced"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Climate;
