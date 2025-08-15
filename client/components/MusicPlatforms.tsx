import { useEffect, useState } from "react";

interface MusicPlatform {
  name: string;
  url: string;
}

interface MusicPlatformsProps {
  platforms: MusicPlatform[];
}

export default function MusicPlatforms({ platforms }: MusicPlatformsProps) {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Show loading for 2 seconds

    return () => clearTimeout(timer);
  }, []);
  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center" style={{ zIndex: -10 }}>
        {/* Full screen loading GIF */}
        <img
          src="/loadtv.gif"
          alt="Loading TV"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      {platforms.map((platform, index) => (
        <a
          key={platform.name}
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-64 h-10 rounded-full text-white text-[8px] md:text-[10.125px] font-normal leading-[14px] md:leading-[18px] tracking-[-0.12px] hover:bg-white/10 transition-colors relative group"
        >
          {platform.name}
          <div className="absolute inset-0 rounded-full border border-white group-hover:border-white/80 transition-colors"></div>
        </a>
      ))}
    </div>
  );
}
