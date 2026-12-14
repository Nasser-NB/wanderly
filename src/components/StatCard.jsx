import Icon from "./Icon.jsx";

function StatCard({ icon, number, text }) {
  return (
    <div className="rounded-xl bg-surface-low p-4">
      <Icon name={icon} size={28} className="text-primary" />
      <p className="mt-2 text-headline-sm">{number}</p>
      <p className="text-body-sm text-neutral">{text}</p>
    </div>
  );
}

export default StatCard;
