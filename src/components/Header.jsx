import { useState } from "react";
import Icon from "./Icon.jsx";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleMenuClick() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-12">
        <a href="#" className="flex items-center gap-2">
          <Icon name="explore" size={28} className="text-primary" />
          <span className="font-heading text-headline-sm">Wanderly</span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex">
          <a href="#" className="text-label-lg text-neutral hover:text-secondary">Home</a>
          <a href="#" className="text-label-lg text-primary">Destinations</a>
          <a href="#" className="text-label-lg text-neutral hover:text-secondary">Travel Packages</a>
          <a href="#" className="text-label-lg text-neutral hover:text-secondary">Build Your Trip</a>
          <a href="#" className="text-label-lg text-neutral hover:text-secondary">Favorites</a>
          <a href="#" className="text-label-lg text-neutral hover:text-secondary">About Us</a>
          <a href="#" className="text-label-lg text-neutral hover:text-secondary">Contact</a>
        </nav>

        <div className="flex items-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full text-neutral hover:bg-surface-container">
            <Icon name="search" size={22} />
          </button>
          <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full text-neutral hover:bg-surface-container">
            <Icon name="bookmark" size={22} />
          </a>
          <a href="#" className="hidden rounded-xl bg-primary px-6 py-2 text-label-lg text-white hover:bg-primary-600 sm:block">
            Book Now
          </a>
          <button
            onClick={handleMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-container xl:hidden"
          >
            <Icon name={isMenuOpen ? "close" : "menu"} size={26} />
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav className="flex flex-col gap-4 border-t border-surface-container px-5 py-4 xl:hidden">
          <a href="#" className="text-label-lg text-neutral">Home</a>
          <a href="#" className="text-label-lg text-primary">Destinations</a>
          <a href="#" className="text-label-lg text-neutral">Travel Packages</a>
          <a href="#" className="text-label-lg text-neutral">Build Your Trip</a>
          <a href="#" className="text-label-lg text-neutral">Favorites</a>
          <a href="#" className="text-label-lg text-neutral">About Us</a>
          <a href="#" className="text-label-lg text-neutral">Contact</a>
          <a href="#" className="rounded-xl bg-primary py-2 text-center text-label-lg text-white sm:hidden">
            Book Now
          </a>
        </nav>
      ) : null}
    </header>
  );
}

export default Header;
