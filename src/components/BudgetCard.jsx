import Icon from "./Icon.jsx";

function BudgetCard({ name, price, stay, food, transport, extraIcon, extra, note, popular = false }) {
  return (
    <div className={`relative flex flex-col justify-between rounded-2xl p-4 ${popular ? "bg-surface-container shadow-sm" : "bg-surface-low"}`}>
      {popular ? (
        <span className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-1 text-label-md text-white">
          Popular Choice
        </span>
      ) : null}

      <div>
        <span className="rounded bg-white px-2 py-1 text-label-md">{name}</span>
        <p className={`mt-3 text-price-display ${popular ? "text-primary" : ""}`}>{price}</p>
        <p className="text-body-sm text-neutral">per day / traveler</p>

        <ul className="mt-4 flex flex-col gap-2 text-body-sm">
          <li className="flex items-center gap-2">
            <Icon name="bed" size={18} className="text-primary" />
            {stay}
          </li>
          <li className="flex items-center gap-2">
            <Icon name="restaurant" size={18} className="text-primary" />
            {food}
          </li>
          <li className="flex items-center gap-2">
            <Icon name="directions_boat" size={18} className="text-primary" />
            {transport}
          </li>
          <li className="flex items-center gap-2">
            <Icon name={extraIcon} size={18} className="text-primary" />
            {extra}
          </li>
        </ul>
      </div>

      <p className="mt-4 text-label-md text-neutral">{note}</p>
    </div>
  );
}

export default BudgetCard;
