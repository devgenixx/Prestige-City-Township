import React from "react";
import masterplan from "../assets/masterPlan/masterPlan.webp";
import Button from "../components/button/buttonMain";

// Reusable Button Component


export const MasterPlan = ({ setContactModal, contactmodal }) => {
  return (
    <div
      className="bg-sumadhuraBrown3 px-4 md:px-[7.5rem] pt-0 pb-16 md:pt-32 md:pb-16 max-w-10xl flex flex-col items-center justify-center"
      id="MasterPlan"
    >
      {/* Title */}
      <h2 className="font-button text-xl md:text-[1.75rem] text-sumadhuraBrown2">
        Master Plan
      </h2>

      {/* Master Plan Image and Button */}
      <div className="relative mt-5">
        <img
          src={masterplan}
          alt="Master Plan"
          className="max-w-screen-lg w-[80vw] pb-4"
        />

        {/* Get Master Plan Button */}
        <Button
            text="Download Brochure"
            onClick={() => setContactModal(!contactmodal)}
            className="absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
            showArrow={false} // Arrow will not be displayed
          />
      </div>
    </div>
  );
};
