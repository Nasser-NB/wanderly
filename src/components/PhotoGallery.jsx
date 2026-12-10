import Icon from "./Icon.jsx";

function PhotoGallery() {
  return (
    <section className="mx-auto mt-4 max-w-7xl px-5 lg:px-12">
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl lg:col-span-2">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPB-TVq0iM5tRpRimgkagfQDKu6UKTzCjonCfAKVcvCC_NBreH-2wYaMKxHskDE3VLj7XvjzlCqtIKdoCmg9pD9Qoap592opCNWqhdvfzuM8KLHssbAHxo2UhzegdPS9ZdUQ9B29PFcu0aev4s59NH5DbbOLApevIsYTx9LIsJ4gANrjrxIJP6GFuidd3N8vlmk01D1kPxim3cYqABDy6Qfr9woebdXNKEJ1A0yRFj75CGPmoRulc"
            alt="Positano"
            className="h-80 w-full object-cover transition duration-500 hover:scale-105 lg:h-128"
          />
          <div className="absolute bottom-6 left-6">
            <span className="rounded bg-white px-2 py-1 text-label-md">Iconic Vista</span>
            <h2 className="mt-2 text-headline-md text-white">Positano & The Dramatic Tyrrhenian Cliffs</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUZwU_XYB-HcSEuro7FypgfkZ1_D4-WSfVWsalTXgdcCalX2wV9AHELpcNaBTwzzBHOkRR_TXYXzx2gDi91A6nEuW9jMPMTxisE6KBDXswtcZ_zOGfw3sfEJJ_euYcHx3s_h2-Jc-_M9F9FqMR8Lf01zd_ExfUoEU6d9_YdrcMlh9eYQzB1AAf-_AZaTrK7IQcSxgQ96yvC-ZkJOl6po-pgFTGV0g74Lquv9I1GZpvo8W8vDzLB3U"
              alt="Lemon Groves"
              className="h-40 w-full object-cover transition duration-500 hover:scale-105 lg:h-30"
            />
            <span className="absolute bottom-2 left-2 rounded bg-secondary/70 px-2 py-0.5 text-label-md text-white">
              Lemon Groves
            </span>
          </div>
          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUEoR6nhvACwi_4JhIJq_5fYNKRFY3g2tV85HGl7EPhQEmrt-NeXr8cLsvfIHIA5_KhiH8Lu1-WGHqHUJPJr3_JRLPtoowUB-QRrOFeI1yfMPachRcxQlgbNtjGrMI1_UfXMhoQiHZR8E8Q5jjlcjwTWhCL7fsFi-zAoLGL8Hrmp4TmT2Ed8-vvn2DwixtHS_fqINDasG4Pi7DLiad9yt_zH-Bo5Ox3R3TJ8RyoXJJR5-QrjbEPlc"
              alt="Private Gozzo Cruise"
              className="h-40 w-full object-cover transition duration-500 hover:scale-105 lg:h-30"
            />
            <span className="absolute bottom-2 left-2 rounded bg-secondary/70 px-2 py-0.5 text-label-md text-white">
              Private Gozzo Cruise
            </span>
          </div>
          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBM4sHwwVQ90P_zLqIghdPaqg_D5UAohODUcLNmPcDEeMaQwNH65pYDMEPLYrQTIyQNQP_S7GQE79gqDOkZEkiYdrM5FpBn9NwnuOp3K8Xm1AdoZV7wbCnGRb3SpiXAig-k-8r6AesK7YhczkjRTxRJe5xVmWOQ_z_vPRe4ubVJEK87eboCrMs0rzAPmX2UO02qyld_V1_Sa-ACNc1DyPOE_shDGUrJcrtPt7krI29sPYM4RWlg0o"
              alt="Positano Twilight"
              className="h-40 w-full object-cover transition duration-500 hover:scale-105 lg:h-30"
            />
            <span className="absolute bottom-2 left-2 rounded bg-secondary/70 px-2 py-0.5 text-label-md text-white">
              Positano Twilight
            </span>
          </div>
          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx0Ta3WGrvbk5vOPRs-4eMEBfHtop2-ATMXk0ovltOsFUS3v5pyfu3QG8u64Z4gYYB3QtVbT4wfT8fyJVA07iKQnL-H0ynLLBcryEpM0bH_OyW2efk8Ogy_WlUBsLRgWkzyh5KFqCM8IxLhO9kIyf0TbdY-3iNDrIZlei8FTM6S5gXC65IDzVO1ERjxmLjWnSAHUiFJP7tpR0hwXY4JY_YzK6xhZ7rXDCBK17x-LvTowXc5pEefro"
              alt="Ravello"
              className="h-40 w-full object-cover transition duration-500 hover:scale-105 lg:h-30"
            />
            <button className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-xl bg-white px-3 py-2 text-label-md">
              <Icon name="grid_view" size={18} className="text-primary" />
              View All 24 Photos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PhotoGallery;
