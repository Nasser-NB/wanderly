import Icon from "./Icon.jsx";
import DestinationCard from "./DestinationCard.jsx";

function SimilarDestinations() {
  return (
    <section className="mt-16 bg-surface-low py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-label-md text-neutral uppercase">Curated Alternatives</p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg">Explore Similar Destinations</h2>
          </div>
          <a href="#" className="flex items-center gap-1 text-label-lg text-primary hover:underline">
            Explore All Mediterranean Escapes
            <Icon name="arrow_forward" size={18} />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <DestinationCard
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAq2ZP_2IozflD-ZpxnrHo44OPHZ5tpusRz5bf0arGyCIzYwThNPetPWlmzIjMkuREh9mTEEXdpffzIWusyMcbzSiTzP1qEg1Ngw4C-gh1B5SoTJWAfEunMD98dJ1tSw3FmNTUG374lET8TDLi_i3jQb5w033ebzDeYAQFhADQsMcHj6OugCZBo33z5kd-0ZBUpo2yIXcdhA_iUhI-Oka0MOufayzxETptRs3TnOxTt2laZjbvpXhM"
            location="Cyclades, Greece"
            rating="4.97"
            title="Santorini & The Cycladic Isles"
            text="Spectacular volcanic caldera cliffs, whitewashed luxury suites, and world-renowned golden hour sunsets over the Aegean Sea."
            price="$1,920"
          />
          <DestinationCard
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCKaHrSLGlXzsAF1TL93g5Yd9fbnaMNfDsENDctlcO1tWpuK2NdtwU4_MPdac6TTG7YDC2VnzfOqf_FW4b6laSOpr7PxIjkKwYf4txoqllw27QWYZKGqsEigQ_fCt7vURB9sz9HtY8e9QlO84uXyBawx-b2gk8NSLNLIGtS1qGvUmqEd1gD77tv8VSu9qNVkKBCnSMgDPhHQ2QM29uw4XGixjVJ315Ro6DGHZ5zTnixvsNPLs_4oeI"
            location="Côte d'Azur, France"
            rating="4.91"
            title="French Riviera: Nice, Cannes & Monaco"
            text="Glamorous Mediterranean boulevards, Belle Époque palaces, and exquisite private beach clubs on the azure French coastline."
            price="$2,450"
          />
          <DestinationCard
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuACzYIS2AwRo2FYaLsaKEO0lnEUeNEgSiD2d5QkgJ8q59dn1uzVVca_IZqlxQxGJY7b-jJYAbKt9nNGX_ksSCsOAc-kBIaCRe2FMaHs9h-adCSVPEOANCAdIDCoBPtZiV7iiKC3LKibheApjF3vw3tFHM_EpAEgPdo-Wl7NPCMnRbRF2Z2oGxp-WSWTUMoXvYHJPwOly01n3OwnxKtfNvd0n6iaKLmhAtD14BKC6m4g92GEp27CV-Y"
            location="Dalmatian Coast, Croatia"
            rating="4.89"
            title="Dubrovnik & The Dalmatian Archipelago"
            text="Dramatic stone fortifications, crystalline Adriatic waters, pine-covered island coves, and centuries of maritime culture."
            price="$1,680"
          />
        </div>
      </div>
    </section>
  );
}

export default SimilarDestinations;
