import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getBooking } from "../bookingApi.js";
import { getDestinations } from "../api.js";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ConfirmationHero from "../components/ConfirmationHero.jsx";
import ConfirmationActions from "../components/ConfirmationActions.jsx";
import ExpeditionOverview from "../components/ExpeditionOverview.jsx";
import PaymentBreakdown from "../components/PaymentBreakdown.jsx";
import Milestones from "../components/Milestones.jsx";
import ConciergeCard from "../components/ConciergeCard.jsx";
import ExploreMoreBanner from "../components/ExploreMoreBanner.jsx";

function BookingConfirmation() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [destinations, setDestinations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getBooking(id), getDestinations().catch(() => [])])
      .then(([bookingData, destinationList]) => {
        if (!active) return;
        setBooking(bookingData);
        setDestinations(destinationList);
        setIsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError("We couldn't find this booking.");
        setIsLoading(false);
      });
    return () => { active = false };
  }, [id]);

  let content;

  if (isLoading) {
    content = <p className="py-32 text-center text-neutral">Loading your booking...</p>;
  } else if (error || !booking) {
    content = (
      <div className="py-32 text-center">
        <p className="text-headline-sm">{error}</p>
        <Link to="/destinations" className="mt-4 inline-block text-primary hover:underline">
          Back to all destinations
        </Link>
      </div>
    );
  } else {
    const destination = destinations.find((item) => String(item.id) === String(booking.destinationId));

    content = (
      <>
        <ConfirmationHero booking={booking} />
        <ConfirmationActions booking={booking} />

        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-6 px-5 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-8">
            {destination ? <ExpeditionOverview booking={booking} destination={destination} /> : null}
            <Milestones />
          </div>

          <div className="lg:col-span-4">
            <PaymentBreakdown booking={booking} />
            <ConciergeCard />
          </div>
        </div>

        <ExploreMoreBanner />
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

export default BookingConfirmation;
