import React, { useState } from "react";
import Button from "../components/button/buttonMain";
import bhk1 from "../assets/pricing/bhk1.jpg";
import bhk2 from "../assets/pricing/bhk2.jpg";
import bhk3 from "../assets/pricing/bhk3.webp";
import bhk4 from "../assets/pricing/bhk1.jpg";

const Configurations = ({ setContactModal, contactmodal }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const configurations = [
    {
      id: 1,
      type: "2 BHK",
      price: "₹ 1.62 Cr*",
      size: "1700 Sq.ft.",
      image: bhk1,
    },
    {
      id: 2,
      type: "3 BHK",
      price: "₹ 1.82 Cr*",
      size: "1900 Sq.ft.",
      image: bhk2,
    },
    {
      id: 3,
      type: "3.5 BHK",
      price: "₹ 2.20 Cr*",
      size: "2100 Sq.ft.",
      image: bhk3,
    },
    {
      id: 4,
      type: "4 BHK",
      price: "₹ 2.50 Cr*",
      size: "2400 Sq.ft.",
      image: bhk4,
    },
  ];

  return (
    <section
      id="Pricing"
      className="bg-PrestigeGrey px-6 md:px-[7.5rem] py-16 md:py-24"
    >
      <div className="container mx-auto flex flex-col items-center gap-8 md:gap-20 px-4 md:px-10">
        {/* Section Title */}
        <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase text-PrestigeBrown text-center">
          Configurations
        </h2>

        {/* Grid Layout for Property Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
          {configurations.map((config, index) => (
            <div
              key={config.id}
              className="border border-PrestigeLightBrown rounded-lg overflow-hidden hover:shadow-md transition-all duration-300"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image with Black & White Filter (Removes Grayscale on Hover) */}
              <div className="relative">
                <img
                  src={config.image}
                  alt={`${config.type}`}
                  className={`w-full h-auto lg:h-72 object-cover transition-all duration-500 
                  ${
                    hoveredIndex === index ? "filter-none" : "filter grayscale"
                  }`}
                />

                {/* ID Tag */}
                <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded text-sm font-semibold text-gray-800 shadow">
                  #{config.id}
                </div>
              </div>

              {/* Property Details Section */}
              <div className="bg-white p-6 space-y-4 flex flex-col md:flex-row justify-between">
                <div className="space-y-4">
                  <h3 className="text-black font-bold text-xl">
                    {config.type}
                  </h3>

                  {/* Pricing and Size (Blurred Until Interaction) */}
                  <div className="text-gray-700 text-base font-medium space-y-1">
                    <div className="space-y-1 flex md:flex-row gap-2">
                      <p className="opacity-80">Starting at:</p>
                      <p className="blur-md">{config.price}</p>
                    </div>

                    <div className="space-y-1 flex md:flex-row gap-2">
                      <p className="opacity-80 mt-2">Size:</p>
                      <p className="blur-md">{config.size}</p>
                    </div>
                  </div>
                </div>

                {/* Get Pricing Button */}
                <div className="flex justify-end items-center mt-4">
                  <Button
                    text="Get Pricing"
                    onClick={() => setContactModal(!contactmodal)}
                    className="h-fit hover:!bg-black hover:!text-sumadhurawhitetext !bg-PrestigeBrown !text-white !border-none"
                    showArrow={false}
                  />
                </div>
              </div>
            </div>
          ))}

          
        </div>

        <Button
            text="Click here to get Master Plan"
            onClick={() => setContactModal(!contactmodal)}
            className="h-fit mx-auto px-7 !py-2 border border-PrestigeBrown !bg-transparent hover:!bg-black !text-black hover:!text-sumadhurawhitetext"
            showArrow={false}
          />
      </div>
    </section>
  );
};

export default Configurations;
