import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getDestinations } from "../api.js";
import { getPackages } from "../packageApi.js";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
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
  const { id } = useParams();
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getDestinations(), getPackages()])
      .then(([destinationList, packageList]) => {
        setDestinations(destinationList);
        setPackages(packageList);
        setIsLoading(false);
      })
      .catch(() => {
        setError("We couldn't load this destination. Please try again later.");
        setIsLoading(false);
      });
  }, []);

  const destination = destinations.find((item) => item.id === id);

  let content;

  if (isLoading) {
    content = <p className="py-32 text-center text-neutral">Loading destination...</p>;
  } else if (error) {
    content = <p className="py-32 text-center text-error">{error}</p>;
  } else if (!destination) {
    content = (
      <div className="py-32 text-center">
        <p className="text-headline-sm">Destination not found</p>
        <Link to="/destinations" className="mt-4 inline-block text-primary hover:underline">
          Back to all destinations
        </Link>
      </div>
    );
  } else {
    const destinationPackages = packages.filter((item) => item.destinationIds?.map(String).includes(String(destination.id)));
    const similarDestinations = destinations.filter((item) => destination.similarDestinationIds?.map(String).includes(String(item.id)));

    content = (
      <>
        <DestinationHeader key={id} destination={destination} />
        <PhotoGallery destination={destination} />
        <QuickFacts destination={destination} />

        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-12 lg:px-12">
          <div className="min-w-0 lg:col-span-8">
            <Narrative name={destination.name} overview={destination.overview} facts={destination.facts} />
            <TopAttractions attractions={destination.attractions} />
            <Experiences experiences={destination.experiences} />
            <Climate climate={destination.climate} season={destination.season} />
            <Budget budgetBreakdown={destination.budgetBreakdown} />
            {destinationPackages.length > 0 ? <Packages packages={destinationPackages} /> : null}
          </div>

          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-6">
              <BookingCard key={id} destination={destination} packages={destinationPackages} />
              <LocationCard location={destination.location} />
            </div>
          </div>
        </div>

        <SimilarDestinations destinations={similarDestinations} />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="bg-surface text-body-md text-secondary">{content}</main>
      <Footer />
    </>
  );
}

export default DestinationDetails;
