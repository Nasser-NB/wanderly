import { useState } from "react";
import Icon from "./Icon.jsx";

function BookingCard() {
  const [packagePrice, setPackagePrice] = useState(1850);
  const [guests, setGuests] = useState(2);

  const total = packagePrice * guests;

  function handlePackageChange(event) {
    setPackagePrice(Number(event.target.value));
  }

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

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl">
      <div className="absolute top-0 right-0 left-0 h-1.5 bg-linear-to-r from-primary to-tertiary"></div>

      <div className="flex items-start justify-between">
        <div>
          <p className="text-label-md text-neutral uppercase">Starting Package From</p>
          <p className="text-headline-lg">
            $1,850 <span className="text-body-sm text-neutral">/ person</span>
          </p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-tertiary px-2 py-1 text-label-md">
          <Icon name="star" size={16} filled={true} className="text-star" />
          4.95 (340)
        </span>
      </div>

      <h3 className="mt-6 text-title-md">Plan Your Amalfi Journey</h3>

      <label className="mt-4 block text-label-md text-neutral uppercase">Select Itinerary Package</label>
      <select
        onChange={handlePackageChange}
        className="mt-1 w-full cursor-pointer rounded-xl bg-surface-low px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
      >
        <option value="1850">Amalfi Coast Escapes (7 Days) – $1,850</option>
        <option value="3250">Southern Europe Serenade (8 Days) – $3,250</option>
      </select>

      <label className="mt-4 block text-label-md text-neutral uppercase">Travel Dates</label>
      <input
        type="date"
        className="mt-1 w-full cursor-pointer rounded-xl bg-surface-low px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
      />

      <label className="mt-4 block text-label-md text-neutral uppercase">Travelers</label>
      <div className="mt-1 flex items-center justify-between rounded-xl bg-surface-low px-3 py-2">
        <span>Guests</span>
        <div className="flex items-center gap-3">
          <button
            onClick={handleMinusClick}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white hover:bg-surface-high"
          >
            -
          </button>
          <span className="w-5 text-center text-title-md">{guests}</span>
          <button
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
          <span className="font-semibold text-secondary">${total}</span>
        </div>
        <div className="mt-1 flex justify-between text-primary">
          <span>Taxes & Port Fees</span>
          <span>Included</span>
        </div>
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-label-lg text-white shadow-md transition hover:bg-primary-600">
        <Icon name="flight_takeoff" size={20} />
        Book This Destination
      </button>
      <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary-100 py-3 text-label-lg transition hover:bg-secondary-200">
        <Icon name="tune" size={20} />
        Customize with Trip Builder
      </button>

      <div className="mt-6 flex flex-col gap-2 text-body-sm text-neutral">
        <p className="flex items-center gap-2">
          <Icon name="support_agent" size={20} className="text-primary" />
          Dedicated 24/7 Amalfi Coast Concierge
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
