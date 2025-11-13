import React from "react";


export const Features = () => {
  // Array containing the features data with images
  const featuresData = [
    { id: 1, title: "Starting Price", value: "1.38 Cr*" },
    { id: 2, title: "Total Units", value: "755",},
    { id: 3, title: "Towers", value: "6" },
    { id: 4, title: "Township Size", value: "180 Acres" },
  ];

  return (
    <section className="w-full bg-PrestigeBrown">
      <div
        className="bg-PrestigeLightBrown text-PrestigeDarkGrey w-full"
        style={{
          boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)", // Adding box-shadow to the parent container
        }}
      >
        <div className="flex flex-wrap justify-between items-center text-center mx-auto max-w-10xl py-12 md:py-10 px-6 md:px-10 gap-3">
          {featuresData.map((feature) => (
            <React.Fragment key={feature.id}>
              {/* Feature Item */}
              <div className="w-[48%] sm:w-[19%] flex flex-col gap-3 sm:gap-4">
                <div className="flex flex-col gap-1 md:gap-4 font-subheading">
                  <h1 className="text-2xl md:text-5xl text-PrestigeBrown font-bold md:font-bold">
                    {feature.value}
                  </h1>
                  <h3 className="text-sm md:text-xl font-medium text-PrestigeDarkGrey font-body">
                    {feature.title}
                  </h3>
                </div>
              </div>

            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
