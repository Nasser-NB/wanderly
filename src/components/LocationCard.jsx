import Icon from "./Icon.jsx";

function LocationCard() {
  return (
    <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-title-md">
        <Icon name="map" size={22} className="text-primary" />
        Location Context
      </div>

      <div className="relative mt-3 h-44 overflow-hidden rounded-xl">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuALoKNZledMra90WOhV2cvGhOtWL2YNFGc-4QC-AB30lhi26qx_lDXw-oB4rwo92HhxVZDfcJRx_LSiSwUeIoB8LtYjvwnIVauBbPjJiM3fhh4F-xY0aT4firO3Ca4zT5bnm1T_H_UwxxIL7hhPlzDM8PMNBmIikyEvv8aJVwYkvXnSTmRg4qdrWSBIlsTfiQ-y5wkC9FUHG11l63mAZgYSFtaTwhSsAW6cN2EbD00H7Oij0CumS6g"
          alt="Amalfi Coast map"
          className="h-full w-full object-cover"
        />
        <button className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-lg bg-white px-3 py-2 text-label-md shadow-md">
          <Icon name="explore" size={16} className="text-primary" />
          Open Interactive Map
        </button>
      </div>

      <div className="mt-2 flex justify-between text-body-sm text-neutral">
        <span>Nearest Airport: Naples (NAP)</span>
        <span>65 km / 90 mins</span>
      </div>
    </div>
  );
}

export default LocationCard;
