import Icon from "./Icon.jsx";

function SocialCard({ icon, count, name, handle }) {
  return (
    <a href="#" className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-low">
          <Icon name={icon} size={22} className="text-primary" />
        </div>
        <span className="rounded-full bg-tertiary px-2 py-0.5 text-label-md text-primary">{count}</span>
      </div>
      <div className="mt-10">
        <p className="text-title-md">{name}</p>
        <p className="text-body-sm text-neutral">{handle}</p>
      </div>
    </a>
  );
}

export default SocialCard;
