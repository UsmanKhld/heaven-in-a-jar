import React, { useEffect, useState } from "react";
import { HiShoppingCart, HiMenu, HiX } from "react-icons/hi";
import hiajLogo from "../../assets/hiaj-logo.png";
import "./Navbar.css";

// variant="overlay": see-through bar over the home page hero that turns solid once you scroll.
const Navbar = ({ variant = "solid" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Hide the bar while scrolling down, bring it back as soon as you scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (y > lastY + 6 && y > 120) setHidden(true);
      else if (y < lastY - 6 || y <= 120) setHidden(false);
      setScrolled(y > 24);
      lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClass = [
    "navbar",
    variant === "overlay" ? "navbar--overlay" : "",
    scrolled ? "navbar--scrolled" : "",
    hidden && !isOpen ? "navbar--hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClass}>
      <div className="container mx-auto">
        <div className="nav-items flex items-center justify-between text-xl">
          {/* Left Side Navigation (hidden on mobile) */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="/"
              className="text-black hover:text-amber-900 transition duration-300"
            >
              Home
            </a>

            <a
              href="/menu"
              className="text-black hover:text-amber-900 transition duration-300"
            >
              Menu
            </a>

            <a
              href="/occasions"
              className="text-black hover:text-amber-900 transition duration-300"
            >
              Gift Giving
            </a>
          </div>

          {/* Hamburger Menu Button (visible on mobile) */}
          <button
            className="lg:hidden text-brown-800 hover:text-brown-600"
            onClick={toggleMenu}
          >
            {isOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </button>

          {/* Centered Logo */}
          <div className="logo mx-auto lg:mx-0">
            <img src={hiajLogo} alt="Heaven in a Jar" className="w-full" />
          </div>

          {/* Right Side - Cart & Order Button (hidden on mobile) */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="/catering"
              className=" text-black hover:text-amber-900 transition duration-300"
            >
              Catering
            </a>
            <a
              href="/about"
              className="text-black hover:text-amber-900 transition duration-300"
            >
              About
            </a>
            <a
              href="/careers"
              className="text-black hover:text-amber-900 transition duration-300"
            >
              Careers
            </a>
            <a href="/cart">
              <button className="text-brown-800 hover:text-brown-600">
                <HiShoppingCart className="w-6 h-6" />
              </button>
            </a>
          </div>
        </div>

        {/* Mobile Menu (visible when isOpen is true) */}
        <div className={`lg:hidden ${isOpen ? "block" : "hidden"}`}>
          <div className="pt-2 pb-3 space-y-1">
            <a
              href="/"
              className="block px-4 py-2 text-brown-800 hover:bg-[#d3c1a5]"
            >
              Home
            </a>

            <a
              href="/menu"
              className="block px-4 py-2 text-brown-800 hover:bg-[#d3c1a5]"
            >
              Menu
            </a>

            <a
              href="/occasions"
              className="block px-4 py-2 text-brown-800 hover:bg-[#d3c1a5]"
            >
              Gift Giving
            </a>

            <a
              href="/catering"
              className="block px-4 py-2 text-brown-800 hover:bg-[#d3c1a5]"
            >
              Catering
            </a>
            <a
              href="/about"
              className="block px-4 py-2 text-brown-800 hover:bg-[#d3c1a5]"
            >
              About
            </a>
            <a
              href="/careers"
              className="block px-4 py-2 text-brown-800 hover:bg-[#d3c1a5]"
            >
              Careers
            </a>

            {/* Mobile Cart and Order Button */}
            <div className="px-4 py-2 space-y-2">
              <button className="flex items-center text-brown-800">
                <HiShoppingCart className="w-6 h-6 mr-2" />
                Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
