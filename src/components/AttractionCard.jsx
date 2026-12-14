import Icon from "./Icon.jsx";

function AttractionCard({ tag, title, location, text }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md">
      <div>
        <span className="rounded bg-tertiary px-2 py-1 text-label-md text-primary">{tag}</span>
        <h3 className="mt-3 text-title-md">{title}</h3>
        <p className="mt-1 text-body-sm text-neutral">{text}</p>
      </div>

      <p className="mt-3 flex items-center gap-1 text-label-md text-neutral">
        <Icon name="location_on" size={16} className="text-primary" />
        {location}
      </p>
    </div>
  );
}

export default AttractionCard;
