import { useState } from "react";
import { sendMessage } from "../bookingApi.js";
import Icon from "./Icon.jsx";
import InputField from "./InputField.jsx";

function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState("Custom Itinerary");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setIsSending(true);
    setIsSent(false);
    setError("");

    const newMessage = {
      fullName: fullName,
      email: email,
      phone: phone,
      purpose: purpose,
      destination: destination,
      message: message,
      newsletter: newsletter,
    };

    sendMessage(newMessage)
      .then(() => {
        setIsSent(true);
        setIsSending(false);
        setFullName("");
        setEmail("");
        setPhone("");
        setPurpose("Custom Itinerary");
        setDestination("");
        setMessage("");
        setNewsletter(false);
      })
      .catch(() => {
        setError("We couldn't send your message. Please try again.");
        setIsSending(false);
      });
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-md md:p-8">
      {isSent ? (
        <div className="mb-6 flex items-start gap-3 rounded-xl bg-tertiary p-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white">
            <Icon name="check" size={20} />
          </div>
          <div>
            <h4 className="text-title-md">Thanks for reaching out!</h4>
            <p className="text-body-sm text-neutral">
              Your sample message has been saved. No email was sent.
            </p>
          </div>
        </div>
      ) : null}

      <p className="text-label-md text-primary uppercase">Start A Conversation</p>
      <h2 className="mt-1 text-headline-md">Design Your Custom Itinerary</h2>
      <p className="mt-2 text-body-sm text-neutral">Use sample contact details. This form saves demo messages to a public service.</p>
      <p className="mt-1 text-neutral">
        Complete the brief below and our curators will orchestrate your voyage down to the finest detail.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputField
            label="Full Name *"
            placeholder="Elena Vance"
            icon="badge"
            required={true}
            value={fullName}
            onChange={setFullName}
          />
          <InputField
            label="Email Address *"
            type="email"
            placeholder="elena@expeditions.com"
            icon="mail"
            required={true}
            value={email}
            onChange={setEmail}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputField
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 392-8172"
            icon="phone"
            value={phone}
            onChange={setPhone}
          />
          <label className="block">
            <span className="text-label-md text-neutral uppercase">Inquiry Purpose *</span>
            <select
              required
              value={purpose}
              onChange={(event) => setPurpose(event.target.value)}
              className="mt-1 w-full cursor-pointer rounded-xl bg-surface-low px-3 py-3 focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option>Custom Itinerary</option>
              <option>Existing Booking</option>
              <option>Corporate & Group Travel</option>
              <option>General Inquiry</option>
            </select>
          </label>
        </div>

        <InputField
          label="Desired Destination & Tentative Dates (Optional)"
          placeholder="e.g. Amalfi Coast, October 2025 (10-14 days)"
          icon="flight_takeoff"
          value={destination}
          onChange={setDestination}
        />

        <label className="block">
          <span className="text-label-md text-neutral uppercase">Tell Us About Your Vision *</span>
          <textarea
            required
            rows="4"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Share your preferences, travel party size, must-have experiences, or special celebrations..."
            className="mt-1 w-full rounded-xl bg-surface-low px-3 py-3 focus:ring-2 focus:ring-primary focus:outline-none"
          ></textarea>
        </label>

        <label className="flex items-start gap-2 text-body-sm text-neutral">
          <input
            type="checkbox"
            checked={newsletter}
            onChange={(event) => setNewsletter(event.target.checked)}
            className="mt-1 h-4 w-4 accent-primary"
          />
          <span>
            Subscribe to <strong className="text-secondary">The Expedition Dispatch</strong> for quarterly secret ports and private flight releases.
          </span>
        </label>

        {error ? <p className="text-body-sm text-error">{error}</p> : null}

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSending}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-label-lg text-white shadow-md transition hover:bg-primary-600 disabled:opacity-60"
          >
            {isSending ? "Sending..." : "Send Inquiry"}
            <Icon name="arrow_forward" size={20} />
          </button>
          <p className="flex items-center gap-1 text-body-sm text-neutral">
            <Icon name="verified_user" size={18} className="text-primary" />
            Demo inquiries only
          </p>
        </div>
      </form>
    </section>
  );
}

export default ContactForm;
