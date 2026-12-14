import Icon from "./Icon.jsx";
import BudgetCard from "./BudgetCard.jsx";

function Budget({ budgetBreakdown }) {
  return (
    <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon name="account_balance_wallet" className="text-primary" />
        <h2 className="text-headline-md">Estimated Daily Budget Breakdown</h2>
      </div>

      <p className="mt-4 text-neutral">
        Estimated daily costs per traveler based on travel style and accommodation preferences.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4">
        {budgetBreakdown.map((tier) => (
          <BudgetCard
            key={tier.tier}
            name={tier.tier}
            price={`$${tier.minPerDay} – $${tier.maxPerDay}`}
            includes={tier.includes}
            popular={tier.tier === "Premium"}
          />
        ))}
      </div>
    </section>
  );
}

export default Budget;
