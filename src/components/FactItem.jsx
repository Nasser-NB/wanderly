import Icon from "./Icon.jsx";

function FactItem({ icon, title, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tertiary">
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
