import Icon from "./Icon.jsx";
import MilestoneStep from "./MilestoneStep.jsx";

function Milestones() {
  return (
    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon name="checklist" className="text-primary" />
        <h3 className="text-headline-sm">Pre-Departure Milestones</h3>
      </div>
      <p className="mt-2 text-body-sm text-neutral">
        Keep your trip details close and review the essentials before departure.
      </p>

      <div className="mt-6 flex flex-col gap-6 border-l-2 border-surface-container pl-4">
        <MilestoneStep
          icon="map"
          title="Step 1: Explore your destination"
          text="Review the local climate and browse activities."
          link="Destination guides →" to="/destinations"
        />
        <MilestoneStep
          icon="badge"
          title="Step 2: Check the details"
          text="Review the reservation and cancellation information."
          link="Read the FAQs →" to="/contact#faq"
        />
        <MilestoneStep
          icon="support_agent"
          title="Step 3: Ask a specialist"
          text="Get help planning your next steps."
          link="Contact our team →" to="/contact"
        />
      </div>
    </section>
  );
}

export default Milestones;
