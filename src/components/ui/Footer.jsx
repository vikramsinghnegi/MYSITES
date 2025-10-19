
export default function Footer() {
  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="mt-14 flex flex-col sm:flex-row items-center sm:items-end justify-between px-5 py-6  bg-[#FAFAF9] text-black-200 text-body-4 md:text-body-3">
      {/* Left Section */}
      <div className="flex flex-col md:flex-row md:w-[62.5vw] lg:w-[57.5vw] justify-between items-center md:items-start mb-4 sm:mb-0">
        <div className="flex space-x-2 items-center mb-2 md:mb-0">
          <span>&copy;</span>
          <span>2024</span>
          <span className="font-extrabold uppercase">Vikram Singh</span>
        </div>
        <div>
          <span className="text-gray-400">Site designed and coded with ❤️‍🔥</span>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={toTop}
        className="flex items-center space-x-2 w-fit group px-4 py-2  border-gray-500 rounded-lg hover:border-gray-200  transition-all duration-300"
      >
        <span className="font-extrabold uppercase hover:font-black transition-all duration-200">
          BACK TO TOP
        </span>
        <span className="transform group-hover:-translate-y-2 transition-transform duration-300 ease-in-out">
          <svg
            className="-rotate-90 w-5 h-5"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0)">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0 0L100 100L0 200L200 100L0 0Z"
                fill="url(#gradient)"
              />
            </g>
            <defs>
              <linearGradient
                id="gradient"
                x1="0"
                y1="0"
                x2="200"
                y2="200"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#D1D1C7" />
                <stop offset="1" stopColor="#999" />
              </linearGradient>
            </defs>
          </svg>
        </span>
       
      </button>
      
      
   
    </footer>
  );
}

