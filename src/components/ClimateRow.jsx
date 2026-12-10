import Icon from "./Icon.jsx";

function ClimateRow({ icon, label, apr, jun, jul, sep, nov }) {
  return (
    <div className="grid grid-cols-6 items-center rounded-xl bg-surface-low p-2 text-center text-body-sm">
      <div className="flex items-center gap-1 text-left text-label-md">
        <Icon name={icon} size={16} className="text-primary" />
        {label}
      </div>
      <div>{apr}</div>
      <div>{jun}</div>
      <div>{jul}</div>
      <div>{sep}</div>
      <div>{nov}</div>
    </div>
  );
}

export default ClimateRow;
