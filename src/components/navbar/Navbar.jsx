import { useState, useEffect, useCallback } from "react";
import { Xmark, MenuScale } from "iconoir-react";
import logo from "../../assets/navbar/prestige-logo.svg";
import Button from "../../components/button/buttonMain";

const navLinks = [
  { name: "Home", href: "#Home" },
  { name: "Overview", href: "#Overview" },
  { name: "Pricing", href: "#Pricing" },
  { name: "Location", href: "#Location" },
  { name: "Amenities", href: "#Amenities" },
  { name: "Gallery", href: "#Gallery" },
];

export const Navbar = ({ contactmodal, setContactModal }) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // useEffect(() => {
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, [handleScroll]);
  // Blur effect for bottom bar on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMobileNav = () => {
    setIsMobileNavOpen((prev) => !prev);
  };

  return (
    <nav
      className={`fixed w-full z-20 top-0 left-0  transition-all duration-300`}
    >

      {/* Logo always visible, overlapping bars */}
      <div className=" hidden md:flex left-0 top-0 ml-6 md:ml-[110px]">
        <img
          src={logo}
          className={`absolute z-40 p-3 bg-white border border-gray-200 transition-all duration-500 
            ${scrolled ? 'h-[98px]' : 'h-[140px]'}`}
          alt="Prestige Logo"
          style={{ pointerEvents: "none" }}
        />

      </div>

      {/* Mobile Header */}
      <div className="lg:hidden flex justify-between items-center p-4 bg-white">
        <img src={logo} alt="Prestige Logo" className="h-12" />
        <button
          type="button"
          onClick={toggleMobileNav}
          className="text-PrestigeDarkGrey focus:outline-none"
          aria-expanded={isMobileNavOpen}
          aria-controls="navbar-sticky"
        >
          {isMobileNavOpen ? (
            <Xmark className="w-8 h-8" />
          ) : (
            <MenuScale className="w-8 h-8" />
          )}
        </button>
      </div>
      <div className="w-full bg-black hidden lg:flex items-center py-1.5 px-0 relative">
        {/* Nav links */}
        <div className="flex-1 flex justify-end space-x-10 h-full items-center mr-[120px]">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="font-body text-white font-medium uppercase tracking-wide text-sm px-3 hover:text-PrestigeBrown transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom White Bar (Desktop Actions) */}
      <div
        className={`w-full hidden lg:flex items-center justify-end pr-[120px] border-gray-100 border-b ${
          scrolled ? "bg-white/60 backdrop-blur-md" : "bg-white"
        }`}
        style={{ minHeight: "66px" }}
      >
        <Button
          text="Enquire Now!"
          onClick={() => setContactModal(!contactmodal)}
          className={`px-7 !py-2 border border-PrestigeBrown !bg-transparent hover:!bg-black !text-black hover:!text-sumadhurawhitetext`}
          showArrow={false}
        />
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`fixed inset-0 bg-white transform ${
          isMobileNavOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out flex flex-col items-center justify-between space-y-6 lg:hidden py-32 z-50`}
      >
        {/* Close Button at the Top Right */}
        <button
          type="button"
          onClick={toggleMobileNav}
          className="absolute top-6 right-6 text-PrestigeDarkGrey focus:outline-none"
        >
          <Xmark className="w-8 h-8" />
        </button>
        <div className="flex-col flex items-center text-center space-y-6">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="font-body text-PrestigeDarkGrey text-lg font-medium hover:text-PrestigeGold transition-all duration-300"
              onClick={() => setIsMobileNavOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
        <Button
          text="Enquire Now!"
          onClick={() => setContactModal(!contactmodal)}
          className={`px-7 !py-2 border border-PrestigeBrown !bg-none hover:!bg-black !text-black hover:!text-sumadhurawhitetext`}
          showArrow={false}
        />
      </div>
    </nav>
  );
};
