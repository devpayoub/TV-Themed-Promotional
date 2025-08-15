import { useState } from "react";
import Navbar from "@/components/Navbar";
import TVCarousel from "@/components/TVCarousel";
import MenuOverlay from "@/components/MenuOverlay";
import ProfileCircle from "@/components/ProfileCircle";
import { menuItems } from "@/data/menuItems";

const carouselItems = [
  {
    id: 1,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/73cd104c00b9b33c3eeb713512920d4ee851c6bb?width=400",
    title: "GDLU",
    action: "STREAM"
  },
  {
    id: 2,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/068ffd1ca967712bbf807bfec60e27cbd47d1196?width=410",
    title: "GDLU",
    action: "SHOP"
  },
  {
    id: 3,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/23d5a622884d7a8cdd52bacf85d2f958ade73a40?width=416",
    title: "GDLU",
    action: "WATCH"
  }
];

export default function Index() {
  const [currentSlide, setCurrentSlide] = useState(2);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSliding, setIsSliding] = useState(false);

  const nextSlide = () => {
    if (isSliding) return;
    setIsSliding(true);
    setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    setTimeout(() => setIsSliding(false), 500);
  };

  const prevSlide = () => {
    if (isSliding) return;
    setIsSliding(true);
    setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
    setTimeout(() => setIsSliding(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isSliding) return;
    setIsSliding(true);
    setCurrentSlide(index);
    setTimeout(() => setIsSliding(false), 500);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden tv-gradient">
      <style>{`
        .slide-transition {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .slide-enter {
          opacity: 0;
          transform: translateX(100px);
        }
        .slide-exit {
          opacity: 0;
          transform: translateX(-100px);
        }
      `}</style>
      
      {/* Background TV Setup Image */}
      <div className="absolute inset-0 flex justify-center items-center">
        <img
          src="/background.avif"
          alt="TV Setup Background"
          className="w-full h-full object-cover  md:scale-[1.2]"
        />
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Main TV Screen Content */}
      <TVCarousel 
        carouselItems={carouselItems}
        currentSlide={currentSlide}
        isSliding={isSliding}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
        goToSlide={goToSlide}
      />

      {/* Menu Overlay */}
      <MenuOverlay 
        isMenuOpen={isMenuOpen}
        menuItems={menuItems}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* Profile Circle */}
      <ProfileCircle onMenuOpen={() => setIsMenuOpen(true)} />
    </div>
  );
}
