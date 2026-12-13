import Icon from "./Icon.jsx";
import AttractionCard from "./AttractionCard.jsx";

function TopAttractions({ attractions }) {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="attractions" className="text-primary" />
          <h2 className="text-headline-md">Top Attractions & Highlights</h2>
        </div>
        <span className="text-label-md text-neutral uppercase">{attractions.length} Must-Sees</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {attractions.map((attraction) => (
          <AttractionCard
            key={attraction.name}
            tag={attraction.tag}
            title={attraction.name}
            location={attraction.location}
            text={attraction.description}
          />
        ))}
      </div>
    </section>
  );
}

export default TopAttractions;
