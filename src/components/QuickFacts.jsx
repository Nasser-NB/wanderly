import FactItem from "./FactItem.jsx";

function QuickFacts() {
  return (
    <section className="mx-auto mt-4 max-w-7xl px-5 lg:px-12">
      <div className="grid grid-cols-2 gap-4 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-5">
        <FactItem icon="calendar_today" title="Best Season" value="May – October" />
        <FactItem icon="schedule" title="Ideal Duration" value="7 – 10 Days" />
        <FactItem icon="payments" title="Daily Budget" value="$250 – $480 / day" />
        <FactItem icon="translate" title="Language" value="Italian / English" />
        <FactItem icon="currency_exchange" title="Currency" value="Euro (€ EUR)" />
      </div>
    </section>
  );
}

export default QuickFacts;
