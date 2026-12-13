import { useState } from "react";
import { useNavigate } from "react-router";
import { createBooking } from "../bookingApi.js";
import Icon from "./Icon.jsx";

function BookingCard({ destination, packages }) {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState("standard");
  const [travelDate, setTravelDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const selectedPackage = packages.find((item) => item.id === selectedId);
  const pricePerPerson = selectedPackage ? selectedPackage.price : destination.price;
  const packageName = selectedPackage ? selectedPackage.name : `${destination.name} Standard Trip`;
  const days = selectedPackage ? selectedPackage.days : destination.durationDays;
  const total = pricePerPerson * guests;

  function handleMinusClick() {
    if (guests > 1) {
      setGuests(guests - 1);
    }
  }

  function handlePlusClick() {
    if (guests < 10) {
      setGuests(guests + 1);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSending(true);
    setError("");

    const booking = {
      destinationId: destination.id,
      destinationName: destination.name,
      packageName: packageName,
      days: days,
      travelDate: travelDate,
      guests: guests,
      pricePerPerson: pricePerPerson,
      total: total,
    };

    createBooking(booking)
      .then((newBooking) => {
        navigate(`/booking-confirmation/${newBooking.id}`);
      })
      .catch(() => {
        setError("We couldn't save your booking. Please try again.");
        setIsSending(false);
      });
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl">
      <div className="absolute top-0 right-0 left-0 h-1.5 bg-linear-to-r from-primary to-tertiary"></div>

      <div className="flex items-start justify-between">
        <div>
          <p className="text-label-md text-neutral uppercase">Starting Package From</p>
          <p className="text-headline-lg">
            ${destination.price.toLocaleString()} <span className="text-body-sm text-neutral">/ person</span>
          </p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-tertiary px-2 py-1 text-label-md">
          <Icon name="star" size={16} filled={true} className="text-star" />
          {destination.rating} ({destination.reviewCount})
        </span>
      </div>

      <h3 className="mt-6 text-title-md">Plan Your {destination.name} Journey</h3>

      <form onSubmit={handleSubmit}>
        <label className="mt-4 block text-label-md text-neutral uppercase">Select Itinerary Package</label>
        <select
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="mt-1 w-full cursor-pointer rounded-xl bg-surface-low px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
        >
          <option value="standard">
            {destination.name} ({destination.durationDays} Days) – ${destination.price.toLocaleString()}
          </option>
          {packages.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.days} Days) – ${item.price.toLocaleString()}
            </option>
          ))}
        </select>

        <label className="mt-4 block text-label-md text-neutral uppercase">Travel Dates</label>
        <input
          type="date"
          required
          value={travelDate}
          onChange={(event) => setTravelDate(event.target.value)}
          className="mt-1 w-full cursor-pointer rounded-xl bg-surface-low px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
        />

        <label className="mt-4 block text-label-md text-neutral uppercase">Travelers</label>
        <div className="mt-1 flex items-center justify-between rounded-xl bg-surface-low px-3 py-2">
          <span>Guests</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleMinusClick}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white hover:bg-surface-high"
            >
              -
            </button>
            <span className="w-5 text-center text-title-md">{guests}</span>
            <button
              type="button"
              onClick={handlePlusClick}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white hover:bg-surface-high"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-surface-low p-3 text-body-sm">
          <div className="flex justify-between text-neutral">
            <span>Estimated Subtotal ({guests} Travelers)</span>
            <span className="font-semibold text-secondary">${total.toLocaleString()}</span>
          </div>
          <div className="mt-1 flex justify-between text-primary">
            <span>Taxes & Maritime Port Fees</span>
            <span>Included</span>
          </div>
        </div>

        {error ? <p className="mt-4 text-body-sm text-error">{error}</p> : null}

        <button
          type="submit"
          disabled={isSending}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-label-lg text-white shadow-md transition hover:bg-primary-600 disabled:opacity-60"
        >
          <Icon name="flight_takeoff" size={20} />
          {isSending ? "Booking..." : "Book This Destination"}
        </button>
      </form>

      <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary-100 py-3 text-label-lg transition hover:bg-secondary-200">
        <Icon name="tune" size={20} />
        Customize with Trip Builder
      </button>

      <div className="mt-6 flex flex-col gap-2 text-body-sm text-neutral">
        <p className="flex items-center gap-2">
          <Icon name="support_agent" size={20} className="text-primary" />
          Dedicated 24/7 {destination.name} Concierge
        </p>
        <p className="flex items-center gap-2">
          <Icon name="eco" size={20} className="text-primary" />
          100% Certified Carbon-Neutral Itinerary
        </p>
        <p className="flex items-center gap-2">
          <Icon name="verified_user" size={20} className="text-primary" />
          Full Flexible Refund Policy up to 30 Days
        </p>
      </div>
    </div>
  );
}

export default BookingCard;
