import React from 'react';

// PageTitle Component: This component receives a 'title' prop and displays it with specific styling.
export const PageTitle = ({ title }) => {
  return (
    // Outer div container with padding and Flexbox layout
    <div className='py-10 flex flex-col w-full'>
      
      {/* Title section with specific styling */}
      <div className='font-semi-bold uppercase text-2xl md:text-5xl text-lightbrown'>
        {title}
      </div>

    </div>
  );
};
