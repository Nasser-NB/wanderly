import Icon from "./Icon.jsx";
import PackageCard from "./PackageCard.jsx";

function Packages() {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="card_travel" className="text-primary" />
          <h2 className="text-headline-md">Available Curated Packages</h2>
        </div>
        <a href="#" className="flex items-center gap-1 text-label-lg text-primary hover:underline">
          All Packages
          <Icon name="arrow_forward" size={18} />
        </a>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <PackageCard
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCIjSY-FgDTipAmW4Rzhn7ZjlxaKQnaZitnlKi-iGAABHcYVgAUvFXlz7-DxkqiaAhpLH46cU1MJwsG0G3b9o0ms55yPr9SVQlIF56eu4fO2nZrzu99Yv4SkdNLOpg0-oQNWI8-D5oC7MgqyrvEFwH2J3MhUMgN6_XsfSjzy9zlk_Rl1ptVTyRYg4eWaG0xTa6GfupqLm8ee2NPoNFmG4V2B5aIXEM_lTBqmyw53ikj_BLI0KQaUd8"
          tag="Bestseller"
          duration="7 Days / 6 Nights"
          departure="Rome / Naples"
          group="Small Group (Max 10)"
          title="Amalfi Coast Escapes: Coastal Serenity & Capri"
          text="7 days exploring Ravello, Positano, Capri private boat tour, Sentiero degli Dei trek, and cliffside culinary experiences."
          price="$1,850"
        />
        <PackageCard
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCjfp3Gl9oYQKroIy_Np_xEiZggy48k3TRz7z7J0BAS9ZK-jWxcG_3MfauZuknc5M8nDmrmKsCX4mEBzp7XBwXH-Ez87NvtqDOehO-j1Cj7OUSuI3NMirV7l9dnQlVaarKbbjXKiKihJKE_GsTUyAwh9SAVIuq5TxaidCl-6FWTtA_MQ4iZ6aFPWV-S-ad9Bt_myKdkyV-hTYccRv95-gZPfy1eZniLuf3-JyTuB7qiJLmVPSBDQ3g"
          tag="Signature Tour"
          duration="8 Days / 7 Nights"
          departure="Naples / Florence"
          group="Private Guided"
          title="Southern Europe Serenade: Amalfi, Capri & Pompeii"
          text="An in-depth ultra-premium expedition including private archaeologist tour in Pompeii, 5-star cliff resort, and sunset yacht sailings."
          price="$3,250"
        />
      </div>
    </section>
  );
}

export default Packages;
