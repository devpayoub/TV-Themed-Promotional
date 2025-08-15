import { X } from "lucide-react";
import { Link } from "react-router-dom";

interface MenuItem {
  id: number;
  label: string;
  url: string;
  active: boolean;
}

interface MenuOverlayProps {
  isMenuOpen: boolean;
  menuItems: MenuItem[];
  onClose: () => void;
}

export default function MenuOverlay({ isMenuOpen, menuItems, onClose }: MenuOverlayProps) {
  if (!isMenuOpen) return null;

  return (
    <div className="absolute inset-0 z-50">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-90 transition-opacity duration-300"></div>

      {/* Menu Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[310px] bg-transparent rounded-[15px] p-6">
          {/* Menu Navigation */}
          <div className="flex flex-col items-center gap-9 py-9">
            {menuItems.map((item) => (
              item.active && (
                <Link
                  key={item.id}
                  to={item.url}
                  onClick={onClose}
                  className="flex items-center justify-center w-56 h-11 rounded-full text-white text-[10.125px] font-normal leading-[18px] tracking-[-0.12px] transition-colors relative bg-black hover:bg-black/80"
                >
                  {item.label}
                  <div className="absolute inset-0 rounded-full border border-white/35"></div>
                </Link>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Close Button (X) */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 w-[70px] h-[70px]">
        <button
          onClick={onClose}
          className="relative w-full h-full flex items-center justify-center bg-black rounded-full border border-white hover:bg-black/80 transition-colors"
        >
          <div className="w-12 text-white text-3xl font-bold">
            X
          </div>    
        </button>
      </div>
    </div>
  );
}
