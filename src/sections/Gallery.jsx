import React, { useEffect } from "react";
import "flowbite";
import pic1 from "../assets/gallery/1.jpg";
import pic2 from "../assets/gallery/2.jpg";
import pic3 from "../assets/gallery/3.jpg";
import pic4 from "../assets/gallery/4.jpg";
import pic5 from "../assets/gallery/5.jpg";
import pic6 from "../assets/gallery/6.jpg";


export const Gallery = () => {
  const images = [pic1, pic2, pic3, pic4, pic5, pic6];

  // Initialize Flowbite Carousel on mount
  useEffect(() => {
    import("flowbite").then((module) => {
      module.initCarousels();
    });
  }, []);

  return (
    <section
      id="Gallery"
      className="container px-6 md:px-10 mx-auto bg-white py-16 md:py-28 flex flex-col gap-10 md:gap-14 items-center justify-center"
    >
      <h2 className="text-3xl md:text-5xl font-bold text-PrestigeBrown uppercase font-subheading text-center">
        Gallery
      </h2>

      {/* Flowbite Image Slider */}
      <div id="gallery" className="relative w-full" data-carousel="slide">
        {/* Carousel Wrapper */}
        <div className="relative h-56 md:h-96 overflow-hidden rounded-lg">
          {/* Group images into pairs to display 2 images per slide */}
          {Array.from({ length: Math.ceil(images.length / 2) }).map((_, index) => (
            <div
              key={index}
              className={`absolute inset-0 duration-700 ease-in-out ${
                index === 0 ? "block" : "hidden"
              }`}
              data-carousel-item={index === 0 ? "active" : ""}
            >
              <div className="flex w-full gap-x-4">
                {/* Display two images per slide */}
                <img
                  src={images[index * 2]}
                  alt={`Gallery Photo ${index * 2 + 1}`}
                  className="w-full md:px-1 md:w-1/2 h-full object-cover rounded-lg"
                />
                {images[index * 2 + 1] && (
                  <img
                    src={images[index * 2 + 1]}
                    alt={`Gallery Photo ${index * 2 + 2}`}
                    className="w-full md:px-1 md:w-1/2 h-full object-cover rounded-lg"
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <button
          type="button"
          className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
          data-carousel-prev
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70">
            <svg
              className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 1 1 5l4 4"
              />
            </svg>
            <span className="sr-only">Previous</span>
          </span>
        </button>

        <button
          type="button"
          className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
          data-carousel-next
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70">
            <svg
              className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m1 9 4-4-4-4"
              />
            </svg>
            <span className="sr-only">Next</span>
          </span>
        </button>
      </div>
    </section>
  );
};
