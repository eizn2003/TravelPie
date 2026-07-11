import { Link } from "react-scroll";
import { IoCloseSharp } from "react-icons/io5";
import { FaBars } from "react-icons/fa";
import { useEffect, useState } from "react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const menuLinks = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Packages", to: "packages" },
    { name: "Features", to: "features" },
    { name: "Contact", to: "contact" },
  ];

  //Disable scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMenuOpen]);

  //Lock body scroll properly(mobile safe)
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      document.body.style.overflow = "";
      document.body.style.height = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Header Section */}
      <header
        className={`fixed top-0 left-0 w-full py-4 z-50 lg:px-25 px-7 transition-all duration-300 ${isMenuOpen ? "bg-black" : isScrolled ? "bg-black/70 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
      >
        <div className="flex justify-between items-center">
          {/* Logo */}

          <div className="lg:text-4xl  text-3xl font-bold text-orange-600">
            TravelPie<span className="text-white">.</span>
          </div>

          {/* Mobile Toggle Button */}
          <button
            className="text-white text-2xl md:hidden z-60"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <FaBars />
          </button>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            {menuLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true}
                duration={500}
                className="text-white hover:text-orange-600 cursor-pointer font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile fullscreen menu(vertical menu slide */}
      <div
        className={`fixed inset-0 bg-black text-white transform transition-transform z-55 duration-300 ease-out will-change-transform ${isMenuOpen ? "translate-y-0" : "-translate-y-full"} flex flex-col justify-center items-center overscroll-none`}
      >
        {/* Close Button */}
        <IoCloseSharp
          className="absolute top-4 right-4 text-3xl cursor-pointer"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Menu Links */}
        <nav className="flex flex-col space-y-6 text-2xl">
          {menuLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              onClick={() => setIsMenuOpen(false)}
              className="cursor-pointer hover:text-orange-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};
