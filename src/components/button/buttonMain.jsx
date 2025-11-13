// Reusable Button Component
import arrow from '../../assets/navbar/fwd-icon.svg'; // Importing arrow icon

const Button = ({ text, onClick, className, showArrow = true }) => {
  return (
    // Button container with applied styles
    <div
      className={`flex items-center px-10 py-3 w-fit text-sumadhuraBrown2 cursor-pointer 
                  font-semibold text-sm md:text-base whitespace-nowrap bg-white border border-black
                  transition-all duration-300 ease-in-out 
                  hover:bg-gray-200 ${className} font-button `} // Combining dynamic and static class names
      onClick={onClick} // Click event handler
    >
      <div>
        {text} {/* Displaying button text */}
      </div>
      {/* Conditionally render the arrow icon based on the showArrow prop */}
      {showArrow && <img src={arrow} alt="arrow" className="ml-2 h-4 md:h-[22px] block" />} 
    </div>
  );
};

export default Button;
