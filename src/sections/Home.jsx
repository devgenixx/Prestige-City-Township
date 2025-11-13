import { useState } from "react";
import herobanner from "../assets/home/banner.png";
import Button from "../components/button/buttonMain"; // Import the Button component
import homeLocation from "../assets/home/location.svg";

// Home Page Component
export const Home = ({ contactmodal, setContactModal }) => {
  return (
    <div
      id="Home"
      className="w-full h-[30rem] min-h-screen md:min-h-[92vh] mt-14 md:mt-[72px] bg-cover bg-[15%_25%]"
      style={{ backgroundImage: `url(${herobanner})` }}
    >
      {/* Overlay for Dark Effect */}
      <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      <div className="relative flex flex-col justify-center h-full w-full items-center gap-8">
        {/* Content Section */}
        <div className="w-full bg-PrestigeDarkGrey bg-opacity-40 p-8">
          <div className="px-5 md:px-10 lg:px-[7.5rem] py-10 flex flex-row justify-center items-center text-white gap-8">
            {/* Main Text Content */}
            <div className="w-full max-w-10xl flex flex-col justify-center items-center text-center lg:text-left gap-4 md:gap-6">
              <h1 className="font-subheading text-3xl md:text-7xl font-bold uppercase">
                Prestige <span className="text-sumadhuraBrown3">City Township</span>
              </h1>
              <p className="font-body text-white text-sm md:text-xl font-medium md:w-4/6 mx-auto w-fit text-center">
                Experience luxury living at The Prestige City: a 180-acre township with premium apartments, villas, and plots on <span className="text-yellow-200">Sarjapur Road</span> .
              </p>

              {/* Enquire Now Button */}
              <Button
                text="Enquire Now!"
                onClick={() => setContactModal(!contactmodal)}
                className="mt-3 hover:!bg-black hover:!text-sumadhurawhitetext !bg-PrestigeBrown !text-white !border-none"
                showArrow={false}
              />
              {/* <Button
                text="Enquire Now!"
                onClick={() => {
                  console.log("🔍 Button Clicked! Toggling modal...");
                  setContactModal((prev) => {
                    console.log("📢 setContactModal called, new state:", !prev);
                    return !prev;
                  });
                }}
                className="mt-3"
              /> */}
            </div>
          </div>
        </div>

        {/* Location Badge (Right Side) */}
        {/* <div className="flex md:absolute bottom-0 md:right-28 z-10">
          <div className="flex gap-2 md:gap-3 bg-Brigadeyellow/90 md:bg-white/100 rounded-[2px] md:rounded-[2px] items-center text-center md:px-10 md:py-6 px-4 py-4">
            <img src={homeLocation} alt="Location" className="h-3 md:h-6" />
            <p className="max-w-96 font-body text-left text-black text-xs md:text-2xl font-medium leading-[130%]">
              Yelahanka
            </p>
          </div>
        </div> */}
      </div>
    </div>
  );
};
