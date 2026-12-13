import Icon from "./Icon.jsx";
import ExperienceCard from "./ExperienceCard.jsx";

function Experiences({ experiences }) {
  return (
    <section className="mt-10">
      <div className="flex items-center gap-2">
        <Icon name="auto_awesome" className="text-primary" />
        <h2 className="text-headline-md">Recommended Curated Experiences</h2>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.title}
            icon="local_activity"
            title={experience.title}
            text={experience.description}
            price={`$${experience.price} ${experience.priceUnit} • ${experience.durationHours} Hours`}
          />
        ))}
      </div>
    </section>
  );
}

export default Experiences;
