import Icon from "./Icon.jsx";
import StatCard from "./StatCard.jsx";

function Narrative({ name, overview, facts }) {
  const factIcons = ["schedule", "directions_walk", "explore"];

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon name="menu_book" className="text-primary" />
        <h2 className="text-headline-md">The {name} Narrative</h2>
      </div>

      {overview.map((paragraph, index) => (
        <p key={index} className={`mt-4 ${index === 0 ? "text-body-lg" : "text-neutral"}`}>
          {paragraph}
        </p>
      ))}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {facts.map((fact, index) => (
          <StatCard key={fact.label} icon={factIcons[index]} number={fact.value} text={fact.label} />
        ))}
      </div>
    </section>
  );
}

export default Narrative;
