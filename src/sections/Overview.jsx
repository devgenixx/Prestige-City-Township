import React from "react";
import image from "../assets/overview/overviewBG.avif";
import Button from "../components/button/buttonMain"; // Reusable Button Component
// import arrowIcon from '../assets/icons/arrow-right.svg'; // Arrow Icon for Button

export const Overview = ({ contactmodal, setContactModal }) => {
  return (
    <div className="bg-white py-16 md:py-24">
      <section
        className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 px-6 md:px-10"
        id="Overview"
      >
        {/* Left: Text Content */}
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left max-w-2xl space-y-6">
          <h1 className="text-PrestigeBrown font-bold text-3xl md:text-5xl uppercase font-subheading">
            Overview
          </h1>
          <p className="text-PrestigeDarkGrey text-sm md:text-lg font-body">
            Explore The Prestige City, a monumental 180-acre integrated township on Sarjapur Road. The newly launched Phase 2 spans 12 acres and features 755 exclusive units across 6 high-rise towers, reaching elevations of G+28 and G+31 floors. This phase offers a wide range of 2, 3, 3.5, and 4 BHK configurations, with prices starting from ₹1.38 Cr onwards, blending modern living with vast green spaces in one self-contained community.
          </p>

          {/* Enquire Now Button */}
          <Button
            text="Enquire Now!"
            onClick={() => setContactModal(!contactmodal)}
            className="mt-3 hover:!bg-black hover:!text-sumadhurawhitetext !bg-PrestigeBrown !text-white !border-none"
            showArrow={false} //
          />
        </div>

        {/* Right: Image Section with Orange Border */}
        <div className="w-full md:w-3/5 flex justify-center">
          <div className="border-4 border-BrigadeOrange1 p-0">
            <img
              src={image}
              alt="Overview"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
