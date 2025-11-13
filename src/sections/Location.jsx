import React from "react";
import Button from "../components/button/buttonMain"; // Import the reusable Button component

export const Location = () => {
  return (
    <section id="Location" className="bg-white py-16 md:py-28">
      <div className="container mx-auto flex flex-col md:flex-row items-start gap-16">
        {/* Left Side: Location Info */}
        <div className="flex flex-col items-start w-full px-6 md:px-10 text-left gap-8">
          <div className="flex flex-col items-start w-full gap-4">
            {/* Section Title */}
            <h1 className="text-3xl md:text-5xl font-bold font-subheading text-PrestigeBrown uppercase">
              Location
            </h1>

            {/* Address */}
            <div className="flex items-center gap-2">
              <span className="text-2xl">📍</span>
              <p className="text-lg md:text-xl font-medium text-black">
                The Prestige City, Sarjapur Road, Bangalore, Karnataka 562125
              </p>
            </div>
          </div>

          {/* Nearby Landmarks List */}
          <ul className="text-left font-body text-base list-disc font-normal pl-5 text-PrestigeDarkGrey">
            <li>
              <span className="font-semibold">0.2 Km</span> from Forum Mall Sarjapura
            </li>
            <li>
              <span className="font-semibold">5.8 Km</span> from DMart Sarjapur
            </li>
            <li>
              <span className="font-semibold">0.7 Km</span> from International School of Management
            </li>
            <li>
              <span className="font-semibold">1 Km</span> from Spandana Heart & Super Speciality Hospital
            </li>
            <li>
              <span className="font-semibold">2 Km</span> from Gully Cricket Adda (GCA)
            </li>
          </ul>

          {/* Google Maps Button */}
          <Button
            text="Open in Google Maps"
            className="mt-4 hover:!bg-black hover:!text-sumadhurawhitetext !bg-PrestigeBrown !text-white !border-none"
            showArrow={false}
            onClick={() =>
              window.open("https://maps.app.goo.gl/YHvrBdJj4mQZHKZw9", "_blank")
            }
          />
        </div>

        {/* Right Side: Google Maps Iframe */}
        <div className="w-full max-w-4xl">
          <div className="relative w-full aspect-[16/9]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15557.89184449976!2d77.76468459901295!3d12.877280748869678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6f78c3e75109%3A0x65c327b0d8584026!2sThe%20Prestige%20City!5e0!3m2!1sen!2sin!4v1762953854277!5m2!1sen!2sin"
              className="absolute top-0 left-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};
