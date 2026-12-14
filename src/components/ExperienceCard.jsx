import Icon from "./Icon.jsx";

function ExperienceCard({ icon, title, text, price }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tertiary">
        <Icon name={icon} size={26} className="text-primary" />
      </div>
      <div>
        <h3 className="text-title-md">{title}</h3>
        <p className="mt-1 text-body-sm text-neutral">{text}</p>
        <p className="mt-2 text-label-md text-primary">{price}</p>
      </div>
    </div>
  );
}

export default ExperienceCard;
