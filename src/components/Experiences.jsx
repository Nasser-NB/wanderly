import Icon from "./Icon.jsx";
import ExperienceCard from "./ExperienceCard.jsx";

function Experiences() {
  return (
    <section className="mt-10">
      <div className="flex items-center gap-2">
        <Icon name="auto_awesome" className="text-primary" />
        <h2 className="text-headline-md">Recommended Curated Experiences</h2>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ExperienceCard
          icon="wine_bar"
          title="Sunset Limoncello & Cooking Class"
          text="Pick fresh Amalfi lemons on a family-run cliff terrace, craft handmade scialatielli pasta, and distill your own private reserve liqueur."
          price="$195 / person • 4.5 Hours"
        />
        <ExperienceCard
          icon="directions_boat"
          title="Private Wooden Gozzo Yacht Charter"
          text="Cruise the coastline aboard an authentic Apreamare gozzo, dropping anchor in secluded bays for snorkeling with chilled Franciacorta."
          price="$890 / vessel • Full Day"
        />
        <ExperienceCard
          icon="directions_car"
          title="Vintage Alfa Romeo Coastal Drive"
          text="Navigate the iconic bends of the SS163 in a restored 1968 Alfa Romeo Spider convertible, guided by an expert local escort."
          price="$450 / pair • 6 Hours"
        />
        <ExperienceCard
          icon="palette"
          title="Cliffside Artisan Ceramics Workshop"
          text="Create hand-painted majolica tiles in an authentic Vietri sul Mare atelier alongside master Italian ceramic artisans."
          price="$140 / person • 3 Hours"
        />
      </div>
    </section>
  );
}

export default Experiences;
