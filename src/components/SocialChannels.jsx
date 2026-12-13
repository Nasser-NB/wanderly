import SocialCard from "./SocialCard.jsx";

function SocialChannels() {
  return (
    <section className="mt-16 bg-surface-low py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-label-md text-primary uppercase">Connected Voyagers</p>
            <h2 className="mt-1 text-headline-lg-mobile md:text-headline-lg">Follow Our Field Dispatches</h2>
          </div>
          <p className="max-w-md text-body-sm text-neutral">
            Explore real-time captures, seasonal destination previews, and live travel insights shared by our expedition guides worldwide.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SocialCard icon="photo_camera" count="124K Followers" name="Instagram" handle="@wanderly.expeditions" />
          <SocialCard icon="smart_display" count="48K Subscribers" name="YouTube Field Film" handle="@WanderlyJourneys" />
          <SocialCard icon="tag" count="32K Followers" name="X / Dispatches" handle="@wanderlytravel" />
          <SocialCard icon="business_center" count="18K Members" name="LinkedIn Corporate" handle="Wanderly Travel Group" />
        </div>
      </div>
    </section>
  );
}

export default SocialChannels;
