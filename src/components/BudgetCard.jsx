import Icon from "./Icon.jsx";

function BudgetCard({ name, price, includes, popular = false }) {
  return (
    <div className={`relative rounded-2xl p-4 ${popular ? "bg-surface-container shadow-sm" : "bg-surface-low"}`}>
      {popular ? (
        <span className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-1 text-label-md text-white">
          Popular Choice
        </span>
      ) : null}

      <span className="rounded bg-white px-2 py-1 text-label-md">{name}</span>
      <p className={`mt-3 text-price-display ${popular ? "text-primary" : ""}`}>{price}</p>
      <p className="text-body-sm text-neutral">per day / traveler</p>

      <ul className="mt-4 flex flex-col gap-2 text-body-sm">
        {includes.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Icon name="check_circle" size={18} className="text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BudgetCard;
