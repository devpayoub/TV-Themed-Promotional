interface Product {
  id: number;
  name: string;
  price: string;
  images: string[];
  preOrder: boolean;
}

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-0">
      {products.map((product) => (
        <div key={product.id} className="bg-black group cursor-pointer">
          {/* Product Image Container */}
          <div className="relative w-full aspect-square overflow-hidden bg-black">
            <img 
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Pre-order Badge */}
            {product.preOrder && (
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-white text-black px-2 py-1 text-[11px] font-bold uppercase tracking-wider">
                  Pre-order
                </div>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="p-3 text-center">
            <h3 className="text-white text-[16px] md:text-[18px] font-semibold uppercase mb-2 leading-tight">
              {product.name}
            </h3>
            <p className="text-white text-sm font-normal">
              {product.price}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
