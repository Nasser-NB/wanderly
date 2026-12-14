import Icon from "./Icon.jsx";

function FactItem({ icon, title, value }) {
  return (
    <div className="flex min-w-0 items-center gap-2 wrap-anywhere">
      <div className="flex size-8 shrink-0 sm:size-10 items-center justify-center rounded-xl bg-tertiary">
        <Icon name={icon} size={22} className="text-primary" />
      </div>
      <div>
        <p className="text-label-md text-neutral">{title}</p>
        <p className="text-title-md">{value}</p>
      </div>
    </div>
  );
}

export default FactItem;
