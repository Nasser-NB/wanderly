import { useState } from "react";
import { Link } from "react-router";
import Icon from "./Icon.jsx";

function ConfirmationActions() {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  function handlePrintClick() {
    window.print();
  }

  function handleCalendarClick() {
    setIsCalendarOpen(!isCalendarOpen);
  }

  return (
    <section className="mx-auto -mt-8 max-w-7xl px-5 lg:px-12">
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-lg lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handlePrintClick}
            className="flex items-center gap-2 rounded-xl bg-surface-low px-4 py-2 text-label-lg transition hover:bg-surface-container"
          >
            <Icon name="print" size={20} className="text-primary" />
            Print Itinerary & Receipt
          </button>

          <div className="relative">
            <button
              onClick={handleCalendarClick}
              className="flex items-center gap-2 rounded-xl bg-surface-low px-4 py-2 text-label-lg transition hover:bg-surface-container"
            >
              <Icon name="event" size={20} className="text-primary" />
              Add to Calendar
              <Icon name={isCalendarOpen ? "expand_less" : "expand_more"} size={20} />
            </button>

            {isCalendarOpen ? (
              <div className="absolute top-12 left-0 z-10 flex w-56 flex-col rounded-xl bg-white p-2 shadow-lg">
                <a href="#" className="flex items-center gap-2 rounded-lg px-3 py-2 text-body-sm hover:bg-surface-low">
                  <Icon name="file_download" size={18} className="text-primary" />
                  Apple Calendar (.ics)
                </a>
                <a href="#" className="flex items-center gap-2 rounded-lg px-3 py-2 text-body-sm hover:bg-surface-low">
                  <Icon name="calendar_month" size={18} className="text-primary" />
                  Google Calendar
                </a>
                <a href="#" className="flex items-center gap-2 rounded-lg px-3 py-2 text-body-sm hover:bg-surface-low">
                  <Icon name="mail" size={18} className="text-primary" />
                  Outlook Calendar
                </a>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-body-sm text-neutral">Instant Support:</span>
          <Link to="/contact" className="rounded-xl border border-surface-container px-4 py-2 text-label-md transition hover:bg-surface-low">
            Emergency Desk 24/7
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ConfirmationActions;
