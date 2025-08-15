import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="absolute top-4 md:top-9 left-0 right-0 z-10">
      <div className="flex justify-between items-center px-4 md:px-8 max-w-[1920px] mx-auto">
      <Link to="/tours">
        <button className="flex items-center justify-center w-20 h-8 md:w-28 md:h-11 rounded-full tv-border text-white text-[8px] md:text-[10.125px] font-normal leading-[14px] md:leading-[18px] tracking-[-0.12px] hover:bg-white/10 transition-colors">
          TOUR
        </button>
        </Link>
        <Link to="/shop">
        <button className="flex items-center justify-center w-20 h-8 md:w-28 md:h-11 rounded-full tv-border text-white text-[8px] md:text-[10.125px] font-normal leading-[14px] md:leading-[18px] tracking-[-0.12px] hover:bg-white/10 transition-colors">
          SHOP
        </button>
        </Link>
      </div>
    </div>
  );
}
