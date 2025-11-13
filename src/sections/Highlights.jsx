import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Importing highlight images
import pic1 from "../icons/highlights/1_h.webp";
import pic2 from "../icons/highlights/2_h.webp";
import pic3 from "../icons/highlights/3_h.webp";
import pic4 from "../icons/highlights/4_h.webp";

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div onClick={onClick}>
      <svg
        width="1.5em"
        height="1.5em"
        viewBox="0 0 24 24"
        strokeWidth="4"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        color="currentColor"
        className="slick-arrow slick-next"
        style={{ display: "block", cursor: "pointer" }}
      >
        <path
          d="M3 12L21 12M21 12L12.5 3.5M21 12L12.5 20.5"
          stroke="black"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </svg>
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div onClick={onClick}>
      <svg
        width="1.5em"
        height="1.5em"
        viewBox="0 0 24 24"
        strokeWidth="4"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        color="currentColor"
        className="slick-arrow slick-prev"
        style={{ display: "block", cursor: "pointer" }}
      >
        <path
          d="M21 12L3 12M3 12L11.5 20.5M3 12L11.5 3.5"
          stroke="black"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </svg>
    </div>
  );
}

// Data for highlight tabs with images
const tabs = [
  {
    id: 1,
    title: "EXTERIOR",
    photos: [pic1, pic2, pic3, pic4], // Array of images for this tab
  },
];

/**
 * Highlights Component
 * Displays a section with a slider showcasing key highlights
 */
export const Highlights = () => {
  // Slider settings for the carousel
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2, // Show 2 slides side-by-side on large screens
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024, // For screens smaller than 1024px
        settings: {
          slidesToShow: 1.5,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 800, // For screens smaller than 800px
        settings: {
          slidesToShow: 1.0,
          slidesToScroll: 1,
          infinite: true,
          arrows: false,
          dots: true,
        },
      },
    ],
  };

  return (
    <div
      className="pb-20 px-4 md:px-24 mx-auto bg-NambiarLightGreen md:pt-20 flex flex-col gap-10"
      id="Highlights"
    >
      {/* Section Title */}
      <div className="text-3xl md:text-5xl font-normal uppercase font-subheading w-full text-PrimaryNambiar">
        Key <span className="bg-PrimaryNambiar text-white p-1 px-2">Highlights</span>
      </div>

      {/* Highlight Slider Section */}
      <div className="flex flex-col justify-center w-full mx-auto">
        {tabs.map((tab) => (
          <Slider {...settings} key={tab.id}>
            {tab.photos.map((photo, index) => (
              <div className="w-full px-4" key={index}>
                {/* Highlight Image */}
                <img
                  src={photo}
                  alt={`Highlight ${index + 1}`}
                  className="w-full h-[30vh] md:h-[50vh] object-cover rounded-lg"
                />
              </div>
            ))}
          </Slider>
        ))}
      </div>
    </div>
  );
};
