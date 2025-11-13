import React from "react";

// Importing amenity icons
import meditate from "../assets/amenities/yoga.png";
import pool from "../assets/amenities/swimming.png";
import gym from "../assets/amenities/gym.png";
import aerobics from "../assets/amenities/aerobics.png";
import tableTennis from "../assets/amenities/table.png";
import poolTable from "../assets/amenities/billiards.png";
import senior from "../assets/amenities/senior.png";
import clubhouse from "../assets/amenities/club.png";
import kids from "../assets/amenities/kids.png";
import squash from "../assets/amenities/squash.png";
import cowork from "../assets/amenities/cowork.png";
import badminton from "../assets/amenities/badminton.png";

// Amenities Data
const amenitiesData = [
  { name: "Yoga Room", icon: meditate },
  { name: "Swimming pool", icon: pool },
  { name: "Gym", icon: gym },
  { name: "Aerobics room", icon: aerobics },
  { name: "Table tennis", icon: tableTennis },
  { name: "Billiards", icon: poolTable },
  { name: "Senior citizen", icon: senior },
  { name: "Club house", icon: clubhouse },
  { name: "Kid’s play area", icon: kids },
  { name: "Squash court", icon: squash },
  { name: "Co-working space", icon: cowork },
  { name: "Badminton courts", icon: badminton },
];

// Main Component for displaying the Amenities Section
export const Amenities = () => {
  return (
    <section id="Amenities" className="bg-PrestigeLightBrown py-16 md:py-28">
      <div className="container mx-auto flex flex-col items-center gap-14 md:gap-20 px-4 md:px-10">
        {/* Section Title */}
        <h2 className="text-3xl md:text-5xl font-bold text-PrestigeBrown font-subheading uppercase text-center">
          Amenities
        </h2>

        {/* Amenities Grid */}
        <div className="w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {amenitiesData.map(({ name, icon }) => (
              <div
                key={name}
                className="flex items-center justify-between w-full border border-PrestigeBrown bg-[#1D1816]/70 p-4 shadow-sm transition-all duration-300 gap-2"
              >
                {/* Amenity Icon */}
                <img src={icon} alt={name} className="h-6 md:h-12" />

                {/* Amenity Name */}
                <span className="text-sm md:text-base font-normal text-white text-right whitespace-normal">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
