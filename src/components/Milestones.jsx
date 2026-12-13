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
        Keep track of preparation items prior to boarding your private flight to Italy.
      </p>

      <div className="mt-6 flex flex-col gap-6 border-l-2 border-surface-container pl-4">
        <MilestoneStep
          icon="smartphone"
          title="Step 1: Download Traveler App"
          text="Sync offline topographic trails, digital hotel keycards, and live chauffeur tracking."
          link="Send App Download Link →"
        />
        <MilestoneStep
          icon="badge"
          title="Step 2: Traveler Profiles"
          text="Upload passport copies and culinary dietary specifications (14 days before departure)."
          link="Open Guest Survey →"
        />
        <MilestoneStep
          icon="video_camera_front"
          title="Step 3: Specialist Briefing"
          text="Scheduled 1-on-1 virtual itinerary walkthrough with your concierge before departure."
          link="Calendar Invite Dispatched"
        />
      </div>
    </section>
  );
}

export default Milestones;
