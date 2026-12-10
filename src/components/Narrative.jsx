import Icon from "./Icon.jsx";
import StatCard from "./StatCard.jsx";

function Narrative() {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon name="menu_book" className="text-primary" />
        <h2 className="text-headline-md">The Amalfi Coast Narrative</h2>
      </div>

      <p className="mt-4 text-body-lg">
        Hanging daringly between cobalt sky and the deep Tyrrhenian, the Amalfi Coast stands as an inimitable triumph of Mediterranean topography and architectural poetry. Inscribed as a UNESCO World Heritage site, this 50-kilometer ribbon of sun-kissed cliff lines stretches from the jagged cliffs of Positano to the tranquil lemon terraces of Vietri sul Mare.
      </p>
      <p className="mt-4 text-neutral">
        Here, life is measured by the toll of medieval church bells, the perfume of fresh wild thyme cascading down ancient mule paths, and the golden hour aperitivo served upon cliffside stone terraces. Whether steering a mahogany runabout toward hidden sea grottos or wandering the cool cloisters of Ravello’s highland villas, Amalfi exudes an intoxicating glamour that remains unmistakably authentic.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon="verified" number="1997" text="UNESCO Cultural Heritage Inscription" />
        <StatCard icon="route" number="50 km" text="Historic Costiera Amalfitana Scenic Route" />
        <StatCard icon="villa" number="13 Towns" text="Distinct Medieval Fishing Villages & Terraces" />
      </div>
    </section>
  );
}

export default Narrative;
