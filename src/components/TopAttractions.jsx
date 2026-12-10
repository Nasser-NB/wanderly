import Icon from "./Icon.jsx";
import AttractionCard from "./AttractionCard.jsx";

function TopAttractions() {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="attractions" className="text-primary" />
          <h2 className="text-headline-md">Top Attractions & Highlights</h2>
        </div>
        <span className="text-label-md text-neutral uppercase">5 Must-Sees</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <AttractionCard
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuArzgduJBz7ZnjhSiCzdLWnliY_qLJpk6TUmX13oqRWraErOFN-lqFN40AWqjVjX0um0QjhS4jEwCRVd73Ad2JYRlNLHiCNKrfAEqlRvb6KPSGv6B03WF_tUnVyCzrt_UHuYz8CIAS2GBalpcRB9KLPJMlNIro4OIZJIzC0vpBpTTUhs1BcLn9UcXtJLLcX-Wb-EIy5XqODE4bF7cBBG2JAIXMg9Gvg8dRvredx-hS9Pjrp83IOEMw"
          tag="Positano"
          title="Positano Cliffside Vista"
          text="The postcard centerpiece of the coast, famous for steep stone staircases, bougainvillea archways, and beach clubs overlooking Spiaggia Grande."
          icon1="timer"
          info1="3-4 Hours"
          icon2="visibility"
          info2="Morning & Sunset"
        />
        <AttractionCard
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuDrW6F27W6PRVrQXGN-lFgjrdLZ03FHk8pxFfi-UdBWVgfTNv4nWhC3FJOYme0hGkOu04JPI8JLGGi0n2j8dT3GioClEUQ4_O1HAcHyxx_VQ0tJcJNXkWep41Ci01ciUnhTsjSXgTauepXWx-BJiPMZmO0U-tzpfVVJt8Qb4iLuhuCU19PUMG9dh2HUgLJxZ8ZKkHucEnKyFswckVWFfxmIsXbufox3vSKsR9pRkejIzaoMLffLbpo"
          tag="Ravello"
          title="Ravello Villa Rufolo & Cimbrone"
          text="Perched 350 meters above sea level, these aristocratic sanctuaries offer classical music festivals, rose cloisters, and the famed Infinity Balcony."
          icon1="timer"
          info1="Half-Day"
          icon2="local_florist"
          info2="Historic Gardens"
        />
        <AttractionCard
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuAU_XXXiFoDwZCdoOaDUTMgjifrTZp6L_qMH6rnKVpct-jvloAD5pvYp5HiPsDY3pCEkNr0wGiSocEF1QKxiHHOpJxARpAEh5CuH-U4aoRiC7HGgQIcDLB5HmjYTMZDADE6401LJz8nSt0veROhAxD4x_phNXwbjAa1Xc2Vksoy90tdy6PYbP7RlEhb46-wSwdzafJP9TBqejfIcKgOaEYf_3Fv8X9f7XmZCZ3beBPSrZFjkJNDVZU"
          tag="Capri & Grottos"
          title="Capri & Blue Grotto by Private Boat"
          text="Sail across the Gulf of Naples around the majestic Faraglioni, slipping quietly into the glowing cerulean depths of the famous sea cave."
          icon1="timer"
          info1="Full-Day Cruise"
          icon2="sailing"
          info2="Private Skipper"
        />
        <AttractionCard
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuAMyhNqaad74xwz0JvymzaoTjCwdCbhxquDqNafJCB7wGOCHCWkzlijJE5IM8jsdr-0j2iXoK2yMA5Zj-qyGvfr6hz5U4hVhih0ffrcamZAxvcNdm5LaD9NRBVdg59cSpiqv3pmcfQ2vzpRroOJWPVyHIYm7eRxUPQhFKJopX_qZbckzrW6P7CQwnWMynW8h_jAXHHuF-vrKw-yTrcpPaghA7LF4muoTKUOqh50-hc8fHju68mOE-I"
          tag="Adventure Trail"
          title="Path of the Gods (Sentiero degli Dei)"
          text="An exhilarating alpine-style ridge trail from Bomerano to Nocelle that delivers 360-degree vistas stretching all the way to the Isle of Capri."
          icon1="hiking"
          info1="7.8 km"
          icon2="terrain"
          info2="Moderate Grade"
        />
        <div className="md:col-span-2">
          <AttractionCard
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDIv6ZYFvdIPQCUlVUyUuCvncQlwsUj3tRHA-4yBbCGkvDv8O7ZIpXdfX0BXYrZZ7WxXZzBvReG_9n2CGahCFXOFQPcDfgi22HRE-9mfwjDesGGTQU5rDOchFfaiQBcQ_dsTyoNqpuTBaGjZ2rSM2fKdHwSKt62aZnKqurdJTVBpXCW66C7IalVQaDSpvXfMSELcy0d53S3sEZ7SUZIqFfEj8FlPt72uPqjFHEt72zTwrw7q85LSIE"
            tag="Historical Heritage"
            title="Amalfi Cathedral & Medieval Paper Museum"
            text="Explore the Arab-Norman Romanesque Duomo di Sant’Andrea with its 62-step staircase and the 13th-century paper mills of the Valle dei Mulini, where handmade cotton paper has been pressed for seven centuries."
            icon1="museum"
            info1="Duomo & Cloister of Paradise"
            icon2="history_edu"
            info2="Artisanal Workshops"
          />
        </div>
      </div>
    </section>
  );
}

export default TopAttractions;
