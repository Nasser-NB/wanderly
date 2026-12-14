import { Link } from 'react-router'
import Icon from "./Icon.jsx";

function MilestoneStep({ icon, title, text, link, to, due = "" }) {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
        <Icon name={icon} size={18} />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="text-title-md">{title}</h4>
          {due ? (
            <span className="rounded bg-tertiary px-2 py-0.5 text-label-md text-primary uppercase">{due}</span>
          ) : null}
        </div>
        <p className="mt-1 text-body-sm text-neutral">{text}</p>
        <Link to={to} className="mt-1 inline-block text-label-md text-primary hover:underline">
          {link}
        </Link>
      </div>
    </div>
  );
}

export default MilestoneStep;
