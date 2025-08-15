import { ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

interface CarouselItem {
  id: number;
  image: string; // This will be the YouTube URL
  title: string;
  action: string;
}

interface TVCarouselProps {
  carouselItems: CarouselItem[];
  currentSlide: number;
  isSliding: boolean;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
}

export default function YTVideo({ 
  carouselItems, 
  currentSlide, 
  isSliding, 
  nextSlide, 
  prevSlide, 
  goToSlide 
}: TVCarouselProps) {

  // Function to convert YouTube URL to embed URL
  const getYouTubeEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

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
  

  // Show actual video content when loaded
  return (
    <div className="absolute inset-0 flex items-center justify-center px-4">
      <div className="relative flex items-center justify-center" style={{ marginTop: '-200px' }}>
        {/* TV Screen Area - Responsive sizing */}
        <div className="flex items-center justify-center min-h-[400px] md:min-h-[600px] lg:min-w-[800px]">
          {/* Carousel Container - Restructured for proper arrow positioning */}
          <div className="relative flex items-center justify-center">
            {/* Current Slide - Centered in TV with smooth animations */}
            <div className={`flex flex-col items-center gap-2 md:gap-3 z-10 relative slide-transition ${isSliding ? 'slide-enter' : ''}`}>
              {/* Video Container - Customizable sizing with local arrows */}
              <div className="relative w-[200px] h-[150px] md:w-[400px] md:h-[250px] flex-shrink-0 rounded-lg overflow-hidden">
                <iframe
                  src={getYouTubeEmbedUrl(carouselItems[currentSlide].image)}
                  title={carouselItems[currentSlide].title}
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                {/* Prev Button - snug to the left edge of the video */}
                <div className="relative mt-1 md:mt-2">
                  <button className="flex items-center justify-center px-3 py-1.5 md:px-5 md:py-2 rounded-full text-white text-[8px] sm:text-[9px] md:text-[10.125px] font-normal leading-[12px] md:leading-[14.4px] hover:bg-white/10 transition-all duration-300">
                    {carouselItems[currentSlide].action}
                  </button>
                  <div className="absolute inset-0 rounded-full border border-white"></div>
                </div>

              </div>

              {/* Title */}
              <div className="text-white text-xl font-normal leading-[12px] md:leading-[14.4px] mt-1 md:mt-2 transition-all duration-500">
                {carouselItems[currentSlide].title}
              </div>

            </div>

            {/* Next Button - Fixed position, doesn't move with content */}
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 -translate-x-[-100%] w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full z-10"
            >
              <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-white" strokeWidth={2} />
            </button>

            {/* Previous Button - Fixed position, doesn't move with content */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-[100%] w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full z-20"
            >
              <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-white rotate-180" strokeWidth={2} />
            </button>

            {/* Pagination Dots - Fixed positioning to match design */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-16 md:translate-y-10">
              <div className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-full" style={{ background: 'rgba(0, 0, 0, 0.2)', backdropFilter: 'blur(2px)' }}>
                {carouselItems.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-1 h-1 rounded-full transition-opacity hover:opacity-100 ${index === currentSlide ? 'bg-white opacity-100' : 'bg-white opacity-50'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
