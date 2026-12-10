import DestinationHeader from "../components/DestinationHeader.jsx";
import PhotoGallery from "../components/PhotoGallery.jsx";
import QuickFacts from "../components/QuickFacts.jsx";
import Narrative from "../components/Narrative.jsx";
import TopAttractions from "../components/TopAttractions.jsx";
import Experiences from "../components/Experiences.jsx";
import Climate from "../components/Climate.jsx";
import Budget from "../components/Budget.jsx";
import Packages from "../components/Packages.jsx";
import BookingCard from "../components/BookingCard.jsx";
import LocationCard from "../components/LocationCard.jsx";
import SimilarDestinations from "../components/SimilarDestinations.jsx";

function DestinationDetails() {
  return (
    <main>
      <DestinationHeader />
      <PhotoGallery />
      <QuickFacts />

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-8">
          <Narrative />
          <TopAttractions />
          <Experiences />
          <Climate />
          <Budget />
          <Packages />
        </div>

        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <BookingCard />
            <LocationCard />
          </div>
        </div>
      </div>

      <SimilarDestinations />
    </main>
  );
}

export default DestinationDetails;
