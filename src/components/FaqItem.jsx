import { useState } from "react";
import Icon from "./Icon.jsx";

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleClick() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="rounded-xl bg-white shadow-sm">
      <button aria-expanded={isOpen} onClick={handleClick} className="flex w-full items-center justify-between gap-4 p-4 text-left">
        <span className="text-title-md">{question}</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-low text-primary">
          <Icon name={isOpen ? "keyboard_arrow_up" : "keyboard_arrow_down"} size={20} />
        </span>
      </button>

      {isOpen ? <p className="px-4 pb-4 text-neutral">{answer}</p> : null}
    </div>
  );
}

export default FaqItem;
