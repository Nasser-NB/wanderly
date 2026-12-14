import Icon from "./Icon.jsx";

function ContactInfoItem({ icon, label, title, text }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tertiary">
        <Icon name={icon} size={20} className="text-primary" />
      </div>
      <div>
        <p className="text-label-md text-neutral uppercase">{label}</p>
        <p className="text-title-md">{title}</p>
        <p className="text-body-sm text-neutral">{text}</p>
      </div>
    </div>
  );
}

export default ContactInfoItem;
