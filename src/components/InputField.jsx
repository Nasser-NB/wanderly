import Icon from "./Icon.jsx";

function InputField({ label, type = "text", placeholder, icon, required = false, value, onChange }) {
  return (
    <label className="block">
      <span className="text-label-md text-neutral uppercase">{label}</span>
      <div className="relative mt-1">
        <input
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-xl bg-surface-low px-3 py-3 pr-10 focus:ring-2 focus:ring-primary focus:outline-none"
        />
        <Icon name={icon} size={20} className="absolute top-3 right-3 text-neutral" />
      </div>
    </label>
  );
}

export default InputField;
