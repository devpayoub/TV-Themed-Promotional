import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import MenuOverlay from "@/components/MenuOverlay";
import { menuItems } from "@/data/menuItems";
import ProfileCircle from "@/components/ProfileCircle";
import { useState } from "react";
import ComingSoon from "@/components/Coming-soon";

export default function Tours() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full relative overflow-hidden tv-gradient">
      {/* Background TV Setup Image */}
      <div className="absolute inset-0 flex justify-center items-center">
        <img
          src="background.avif"
          alt="TV Setup Background"
          className="w-full h-full object-cover  md:scale-[1.2]"
        />
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Coming Soon - Centered in TV Screen */}
      <div className="absolute inset-0 flex items-center justify-center mt-[-200px]">
        <ComingSoon />
      </div>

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
