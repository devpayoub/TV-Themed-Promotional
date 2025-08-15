import { Search, User, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import ProductGrid from "@/components/ProductGrid";

const products = [
  {
    id: 1,
    name: "Tactical Truck Tee",
    price: "$40.00 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/2c536ed417147c6f4b28e5c09c8f626e09dca51c?width=1279",
      "https://api.builder.io/api/v1/image/assets/TEMP/7909533a1c1b73328067e11df5d375b478819745?width=1279"
    ],
    preOrder: true
  },
  {
    id: 2,
    name: "GDLU x Dreamville - Dollar A Dream Tee",
    price: "$40.00 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/08e1c6509e2c124f806e9746c89921b4c0dc232f?width=1279",
      "https://api.builder.io/api/v1/image/assets/TEMP/9147a5ce5bbd4ae617fdbb231dcdb11c2d255a0e?width=1279"
    ],
    preOrder: true
  },
  {
    id: 3,
    name: "Masks Hoodie",
    price: "$85.00 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/6fdcbf10b34c8d6d470ea2facfa9f29188d3ba8c?width=1279",
      "https://api.builder.io/api/v1/image/assets/TEMP/97361005cdd92198cae592e9b91f30f33abcf8a8?width=1279"
    ],
    preOrder: true
  },
  {
    id: 4,
    name: "GDLU Trucker Hat",
    price: "$35.00 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/dab763b0c1604b3bc812653839ada60c454acdc9?width=1279",
      "https://api.builder.io/api/v1/image/assets/TEMP/f2ea8a067d6b540552aa76b1e930c2cffff258f2?width=1279"
    ],
    preOrder: true
  },
  {
    id: 5,
    name: "GDLU Camo Barbed Wire Hat",
    price: "$35.00 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/e004d799174a0fa7d01efe9607e159f4ec5f2815?width=1279",
      "https://api.builder.io/api/v1/image/assets/TEMP/58e3fd6aa891548e4bd844a900c2bab247af8d69?width=1279"
    ],
    preOrder: true
  },
  {
    id: 6,
    name: '"God Does Like Ugly" Standard Vinyl',
    price: "$40.00 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/81ae1340beb927be608a762e3761620d1a76c1ed?width=1279"
    ],
    preOrder: true
  },
  {
    id: 7,
    name: '"God Does Like Ugly" CD',
    price: "$14.00 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/2c8df393ec03b5cd93546cac4d03be2d057dbcfe?width=1279"
    ],
    preOrder: true
  },
  {
    id: 8,
    name: '"God Does Like Ugly" Digital Explicit',
    price: "$11.99 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/8fa750be3748b03faaf9c1158e87a761891b0d31?width=1279"
    ],
    preOrder: false
  },
  {
    id: 9,
    name: '"God Does Like Ugly" Digital Edited',
    price: "$11.99 USD",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/8fa750be3748b03faaf9c1158e87a761891b0d31?width=1279"
    ],
    preOrder: false
  }
];

export default function Shop() {
  return (
    <div className="min-h-screen text-white">
      {/* Skip to content */}
      <div className="sr-only">
        <a href="#main-content" className="bg-black/10 text-black text-sm px-6 py-1 inline-block">
          Skip to content
        </a>
      </div>

      {/* Header */}
      <header className="w-full bg-transparent hover:bg-black/80 transition-colors duration-300 absolute top-0 left-0 right-0 z-50">
        <div className="max-w-[1920px] mx-auto px-4 md:px-10 py-3 flex items-center justify-between">
          {/* Home Link */}
          <div className="flex items-center">
            <Link to="/" className="text-white text-[12px] md:text-[15px] font-semibold uppercase tracking-wide hover:opacity-80 transition-opacity">
              Home
            </Link>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-2 md:gap-5">
            {/* Search Button */}
            <button className="p-2 md:p-3 hover:bg-white/10 rounded-full transition-colors">
              <Search className="w-4 h-4 md:w-5 md:h-5 text-white" strokeWidth={1.5} />
            </button>

            {/* Account Button */}
            <button className="p-2 md:p-3 hover:bg-white/10 rounded-full transition-colors">
              <User className="w-4 h-4 md:w-5 md:h-5 text-white" strokeWidth={1.5} />
            </button>

            {/* Cart Button */}
            <button className="p-2 md:p-3 hover:bg-white/10 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] md:h-auto overflow-hidden">
        <video
          src="/jid.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Hero Content Wrapper */}
        <div className="absolute inset-0 flex flex-col justify-start items-center md:justify-center">
          <div className="w-[53%] md:w-[34%] h-fit flex flex-col gap-3 justify-center items-start md:items-center p-0">
            {/* Content can be added here */}
          </div>
        </div>
      </section>

      {/* Brand Divider */}
      <section className="relative -mt-[100px] md:-mt-[650px]">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/efe9fa111954a7e81ed8d0f64af15a96e6438f8c?width=3840"
          alt="JID Store Logo Divider"
          className="w-full h-auto max-h-[100px] md:max-h-[226px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent"></div>
      </section>

      {/* Main Content */}
      <main id="main-content" className="bg-black py-8 md:py-1 relative z-10">
        <div className="max-w-[1920px] mx-auto px-4">
          {/* Products Grid */}
          <ProductGrid products={products} />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black py-8 md:py-10">
        <div className="max-w-[1440px] mx-auto px-4 md:px-60">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            {/* Copyright */}
            <div className="flex flex-wrap items-center gap-1 text-white/60 text-xs uppercase">
              <span>© 2025</span>
              <Link to="/" className="underline hover:text-white transition-colors">
                JID Official Store
              </Link>
              <span>.</span>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap gap-3 text-white/60 text-xs uppercase">
              <a href="/privacy" className="underline hover:text-white transition-colors">
                Privacy policy
              </a>
              <a href="/refund" className="underline hover:text-white transition-colors">
                Refund policy
              </a>
              <a href="/terms" className="underline hover:text-white transition-colors">
                Terms of service
              </a>
              <a href="/contact" className="underline hover:text-white transition-colors">
                Contact information
              </a>
              <a href="/shipping" className="underline hover:text-white transition-colors">
                Shipping policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
