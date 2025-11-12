import { useState } from "react";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="hidden items-center space-x-8 md:flex">
        {/* menu item */}
        <div className="group">
          <a href="#" className="text-white">
            About
          </a>
          <div className="group-hover:border-b" />
        </div>

        {/* menu item */}
        <div className="group">
          <a href="#" className="text-white">
            Careers
          </a>
          <div className="group-hover:border-b" />
        </div>

        {/* menu item */}
        <div className="group">
          <a href="#" className="text-white">
            Products
          </a>
          <div className="group-hover:border-b" />
        </div>

        {/* menu item */}
        <div className="group">
          <a href="#" className="text-white">
            Events
          </a>
          <div className="group-hover:border-b" />
        </div>

        {/* menu item */}
        <div className="group">
          <a href="#" className="text-white">
            Support
          </a>
          <div className="group-hover:border-b" />
        </div>
      </div>

      {/* hamburger menu */}
      <div className="block md:hidden">
        <button
          id="hamburger-button"
          className={
            menuOpen
              ? "z-40 block hamburger focus:outline-none md:hidden open"
              : "z-40 block hamburger focus:outline-none md:hidden"
          }
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="hamburger-top" />
          <span className="hamburger-middle" />
          <span className="hamburger-bottom" />
        </button>

        {/* mobile menu */}

        <div className={menuOpen ? "flex mobile-menu" : "hidden mobile-menu"}>
          <a href="#" className="uppercase text-xl hover:text-pink-500">
            About
          </a>
          <a href="#" className="uppercase text-xl hover:text-pink-500">
            Careers
          </a>
          <a href="#" className="uppercase text-xl hover:text-pink-500">
            Products
          </a>
          <a href="#" className="uppercase text-xl hover:text-pink-500">
            Events
          </a>
          <a href="#" className="uppercase text-xl hover:text-pink-500">
            Support
          </a>
        </div>
      </div>
    </>
  );
};

export default NavBar;
