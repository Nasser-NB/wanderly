import Icon from "./Icon.jsx";

function ClimateCard({ period, summary, notes, isBest = false }) {
  return (
    <div className={`rounded-xl p-4 ${isBest ? "bg-tertiary" : "bg-surface-low"}`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-title-md">{period}</h3>
        {isBest ? (
          <span className="rounded-full bg-primary px-2 py-0.5 text-label-md text-white">Best Time</span>
        ) : null}
      </div>
      <p className="mt-2 text-body-sm">{summary}</p>
      <p className="mt-3 flex items-start gap-1 text-body-sm text-neutral">
        <Icon name="directions_bus" size={16} className="text-primary" />
        {notes}
      </p>
    </div>
  );
}

export default ClimateCard;
