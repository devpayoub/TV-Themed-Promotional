import { Link } from "react-router-dom";
import MusicPlatforms from "@/components/MusicPlatforms";
import Navbar from "@/components/Navbar";
import MenuOverlay from "@/components/MenuOverlay";
import { menuItems } from "@/data/menuItems";
import ProfileCircle from "@/components/ProfileCircle";
import { useState } from "react";

const musicPlatforms = [
  { name: "APPLE MUSIC", url: "https://music.apple.com" },
  { name: "SPOTIFY", url: "https://open.spotify.com" },
  { name: "SOUNDCLOUD", url: "https://soundcloud.com" },
  { name: "AMAZON MUSIC", url: "https://music.amazon.com" },
  { name: "DEEZER", url: "https://www.deezer.com" },
  { name: "TIDAL", url: "https://tidal.com" }
];

export default function Music() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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


      {/* Music Platform Links - Centered in TV Screen */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex items-center justify-center mt-[-200px] md:mt-[]  ">
          <MusicPlatforms platforms={musicPlatforms} />
        </div>
      </div>

      {/* Profile Circle */}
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
