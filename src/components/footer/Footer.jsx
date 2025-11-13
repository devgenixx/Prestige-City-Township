import React from "react";
import Button from "../button/buttonMain"; // Reusable button component

// Accept contactmodal and setContactModal as props here
const Footer = ({ contactmodal, setContactModal }) => {
  return (
    <div className="relative w-full bg-[#1D1816]">
      {/* Call to Action Section */}
      <div className="flex flex-col text-center gap-6 md:gap-8 items-center justify-center mx-auto py-24 md:py-32 w-full">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold font-subheading text-white uppercase">
          Still Have a <br className="md:hidden" /> Question?
        </h2>

        {/* Google Maps Button */}
        <Button
          text="Contact us"
          className=" hover:!bg-white hover:!text-black !bg-PrestigeBrown !text-white !border-none"
          showArrow={false}
          // This will now work correctly
          onClick={() => setContactModal(!contactmodal)}
        />
      </div>

      {/* Footer Section */}
      <footer className="border-t border-gray-300 py-6 px-5 w-full">
        <div className="max-w-8xl text-xs sm:text-base flex flex-col md:flex-row gap-4 justify-between items-center w-full mx-auto text-PrestigeGrey font-medium font-body">
          {/* Privacy Policy */}
          <p>
            <button className="underline">Privacy Policy</button>
          </p>

          {/* Disclaimer */}
          <p className="text-center md:text-left">
            <span className="font-semibold">Disclaimer:</span> This website is
            not an official site; it belongs to the authorized channel partner
            and is for informational purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;