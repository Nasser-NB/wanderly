import { useState } from "react";
import Icon from "./Icon.jsx";

function ConfirmationHero({ booking }) {
  const [isCopied, setIsCopied] = useState(false);
  const reference = `WND-${booking.id}`;

  async function handleCopyClick() {
    try {
      await navigator.clipboard.writeText(reference)
      setIsCopied(true)
    } catch {
      window.prompt('Copy booking reference', reference)
    }
  }

  return (
    <section className="bg-linear-to-b from-surface-low to-surface pt-10 pb-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
            <Icon name="verified" size={36} filled={true} />
          </div>
          <div>
            <p className="flex items-center gap-1 text-label-md text-primary uppercase">
              <Icon name="check_circle" size={16} />
              Booking Confirmation
            </p>
            <h1 className="mt-1 text-headline-lg-mobile md:text-headline-lg">Your Adventure Awaits!</h1>
            <p className="mt-2 max-w-xl text-neutral">
              Congratulations! Your booking for the <strong className="text-secondary">{booking.packageName}</strong> has been confirmed. This is a simulated booking. No payment was taken.
            </p>
          </div>
        </div>

        <div className="w-full rounded-2xl bg-white p-5 shadow-md lg:w-80">
          <p className="text-label-md text-neutral uppercase">Booking Reference</p>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-headline-sm">#{reference}</span>
            <button
              aria-label={isCopied ? 'Reference copied' : 'Copy reference'} onClick={handleCopyClick}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-low hover:bg-surface-container"
            >
              <Icon name={isCopied ? "done" : "content_copy"} size={18} className={isCopied ? "text-primary" : ""} />
            </button>
          </div>

          <p className="mt-3 flex items-center gap-2 text-label-md text-primary uppercase">
            <span className="h-2 w-2 rounded-full bg-primary"></span>
            Reservation confirmed
          </p>

          <div className="mt-4 flex items-center gap-3 border-t border-surface-container pt-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary text-label-lg text-primary">
              CC
            </div>
            <div>
              <p className="text-body-sm text-neutral">Dedicated Concierge Lead</p>
              <p className="text-title-md">Chloe Chen</p>
              <p className="flex items-center gap-1 text-body-sm text-primary">
                <Icon name="chat" size={14} />
                +1 800 592-6337
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConfirmationHero;
