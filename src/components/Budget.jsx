import Icon from "./Icon.jsx";
import BudgetCard from "./BudgetCard.jsx";

function Budget() {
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
        <BudgetCard
          name="Boutique Explorer"
          price="$240 – $320"
          stay="Charming B&B or 3-star cliff hotel"
          food="Local trattorias & fresh pizza"
          transport="Public hydrofoils & coastal buses"
          extraIcon="hiking"
          extra="Self-guided coastal hikes"
          note="Best for independent slow travelers"
        />
        <BudgetCard
          name="Premium Coastal"
          price="$380 – $540"
          stay="4-star sea view terrace hotel"
          food="Michelin-listed seaside dining"
          transport="Shared semi-private boat charters"
          extraIcon="wine_bar"
          extra="Guided wine & culinary tours"
          note="Balanced luxury and leisure"
          popular={true}
        />
        <BudgetCard
          name="Ultra Luxury"
          price="$750 – $1,200+"
          stay="5-star luxury palace suites"
          food="Private chef & Michelin starred dinners"
          transport="Dedicated private gozzo yacht charter"
          extraIcon="concierge"
          extra="24/7 VIP Concierge & car service"
          note="Uncompromising bespoke escape"
        />
      </div>
    </section>
  );
}

export default Budget;
