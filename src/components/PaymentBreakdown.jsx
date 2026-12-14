import { money } from '../tripPlan'
import PaymentRow from "./PaymentRow.jsx";

function PaymentBreakdown({ booking }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-headline-sm">Payment Breakdown</h3>
        <span className="rounded bg-tertiary px-2 py-0.5 text-label-md text-primary">Simulated</span>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <PaymentRow label="Price per person" amount={`$${booking.pricePerPerson.toLocaleString()}`} />
        <PaymentRow label="Travelers" amount={`× ${booking.guests}`} />
        {booking.roomTotal > 0 && <PaymentRow label="Accommodation" amount={money(booking.roomTotal)} />}
        {booking.activities > 0 && <PaymentRow label="Experiences" amount={money(booking.activities)} />}
        {booking.upgrades?.map(item => <PaymentRow key={item.name} label={item.name} amount={money(item.amount)} />)}
        <PaymentRow label="Taxes & Fees" amount="Included" />
      </div>

      <div className="mt-4 rounded-xl bg-surface-low p-3">
        <div className="flex justify-between text-label-md text-neutral uppercase">
          <span>Total Amount</span>
          <span className="text-primary">USD</span>
        </div>
        <p className="mt-1 text-price-display">${booking.total.toLocaleString()}</p>
      </div>
    </section>
  );
}

export default PaymentBreakdown;
