import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import MenuOverlay from "@/components/MenuOverlay";
import { menuItems } from "@/data/menuItems";
import ProfileCircle from "@/components/ProfileCircle";
import { useState } from "react";
import ComingSoon from "@/components/Coming-soon";
import YTVideo from "@/components/YTVideo";

const carouselItems = [
    {
      id: 1,
      image: "https://www.youtube.com/watch?v=_hkoMopfRJU",
      title: "Offset & JID - Bodies",
      action: "WATCH"
    },
    {
      id: 2,
      image: "https://www.youtube.com/watch?v=4xTvosylOkk",
      title: "What We On (feat. Don Toliver)",
      action: "WATCH"
    },
    {
      id: 3,
      image: "https://www.youtube.com/watch?v=JPyOYoNleFo",
      title: "Animals (Pt.1) ft. Eminem",
      action: "STREAM"
    }
  ];
  
export default function Video() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(2);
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
      {/* Background TV Setup Image */}
      <div className="absolute inset-0 flex justify-center items-center">
        <img
          src="back.avif"
          alt="TV Setup Background"
          className="w-full h-full object-cover  md:scale-[1.2]"
        />
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Coming Soon - Centered in TV Screen */}
      <YTVideo 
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
