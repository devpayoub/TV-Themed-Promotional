import { useEffect, useState } from "react";

export default function ComingSoon() {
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
      <div className="flex items-center justify-center">
         <div className="text-white text-2xl tracking-wider">
            COMING SOON
          </div>  
      </div>
    );
  }
  