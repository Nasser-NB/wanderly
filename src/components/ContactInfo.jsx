import ContactInfoItem from "./ContactInfoItem.jsx";

function ContactInfo() {
  return (
    <section className="mt-6 flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm">
      <ContactInfoItem
        icon="location_on"
        label="Office Headquarters"
        title="Wanderly Sanctuary Studio"
        text="500 Explorer Way, Suite 400, San Francisco, CA 94105"
      />
      <ContactInfoItem
        icon="call"
        label="24/7 Concierge Hotline"
        title="+1 (800) 592-6337"
        text="Toll-free across North America & Caribbean"
      />
      <ContactInfoItem
        icon="alternate_email"
        label="Direct Dispatch Email"
        title="concierge@wanderlytravel.com"
        text="Encrypted itinerary communications"
      />
      <ContactInfoItem
        icon="schedule"
        label="Operating Hours"
        title="Monday – Sunday"
        text="24/7 Continuous Global Response Network"
      />
    </section>
  );
}

export default ContactInfo;
