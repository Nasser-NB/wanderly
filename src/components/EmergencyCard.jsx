import Icon from "./Icon.jsx";

function EmergencyCard() {
  return (
    <section className="rounded-2xl bg-primary-700 p-6 text-white shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-label-md uppercase">
            <span className="h-2 w-2 rounded-full bg-tertiary"></span>
            Emergency Rapid Response
          </p>
          <h3 className="mt-2 text-headline-sm text-white">In-Transit Travelers</h3>
          <p className="mt-2 text-body-sm text-tertiary-100">
            Facing airline disruptions or immediate itinerary adjustments abroad? Speak with on-duty managers immediately.
          </p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
          <Icon name="chat" size={22} />
        </div>
      </div>

      <a
        href="https://wa.me/18005926337"
        target="_blank"
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-label-lg text-primary transition hover:bg-tertiary"
      >
        <Icon name="forum" size={20} />
        Message On WhatsApp Desk
      </a>
    </section>
  );
}

export default EmergencyCard;
