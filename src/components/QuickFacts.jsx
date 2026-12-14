import FactItem from "./FactItem.jsx";

function QuickFacts({ destination }) {
  const duration = destination.idealDuration;
  const budget = destination.dailyBudget;
  const currency = destination.currency;

  return (
    <section className="mx-auto mt-4 max-w-7xl px-5 lg:px-12">
      <div className="grid grid-cols-2 gap-4 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-5">
        <FactItem icon="calendar_today" title="Best Season" value={destination.season} />
        <FactItem icon="schedule" title="Ideal Duration" value={`${duration.minDays} – ${duration.maxDays} Days`} />
        <FactItem icon="payments" title="Daily Budget" value={`$${budget.min} – $${budget.max} / day`} />
        <FactItem icon="translate" title="Language" value={destination.languages.join(" / ")} />
        <FactItem icon="currency_exchange" title="Currency" value={`${currency.name} (${currency.code})`} />
      </div>
    </section>
  );
}

export default QuickFacts;
