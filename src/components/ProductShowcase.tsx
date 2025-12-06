import { Heart, Eye, Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Lycra Cotton Stretchable | Plain Formal Trousers',
    color: 'Charcoal Black',
    price: 1349,
    originalPrice: 2699,
    discount: 50,
    rating: 5,
    sold: '500+ Units Sold',
  },
  {
    id: 2,
    name: 'Lycra Cotton Stretchable | Plain Formal Trousers',
    color: 'Navy Blue',
    price: 1349,
    originalPrice: 2699,
    discount: 50,
    rating: 5,
    sold: '500+ Units Sold',
  },
  {
    id: 3,
    name: 'Premium Aesthetic Collection | Formal Trousers',
    color: 'Caramel Brown',
    price: 1349,
    originalPrice: 2699,
    discount: 50,
    rating: 5,
    sold: '500+ Units Sold',
  },
  {
    id: 4,
    name: 'Plain Formal Trousers | Polo Fit',
    color: 'Stone Grey',
    price: 1349,
    originalPrice: 2699,
    discount: 50,
    rating: 5,
    sold: '500+ Units Sold',
  },
];

export default function ProductShowcase() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Featured Products</h2>
          <p className="text-gray-600 text-lg">Premium quality trousers for the modern professional</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-orange-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {product.discount}% OFF
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 hover:text-white transition">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 hover:text-white transition">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-gray-400">
                    <div className="w-32 h-32 bg-white/50 rounded-full flex items-center justify-center">
                      <div className="w-24 h-24 bg-gray-300 rounded-full"></div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-2">
                    <Star className="w-4 h-4 fill-orange-600 text-orange-600" />
                    <span>{product.sold}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-orange-600 text-orange-600" />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">({product.rating}.0)</span>
                </div>

                <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[3rem]">
                  {product.name}
                </h3>

                <p className="text-sm text-gray-600">{product.color}</p>

                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                  <span className="text-lg text-gray-400 line-through">₹{product.originalPrice}</span>
                </div>

                <button className="w-full bg-black hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-4 rounded-lg font-medium text-lg transition transform hover:scale-105">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
