import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzIyMiIgb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-full">
                New Collection 2024
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Premium Trousers,
              <span className="block text-orange-600">Crafted in India</span>
            </h1>

            <p className="text-lg text-gray-300 max-w-xl">
              Consciously crafted in small batches using natural fabrics and meticulous finishing.
              Slow fashion ethics, timeless silhouettes, and everyday comfort—made in India for people and the planet.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-medium flex items-center gap-2 transition transform hover:scale-105">
                Shop Trousers
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-lg font-medium transition">
                View Collection
              </button>
            </div>

            <div className="flex gap-12 pt-8">
              <div>
                <div className="text-4xl font-bold text-orange-600">500+</div>
                <div className="text-sm text-gray-400">Units Sold</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600">5.0</div>
                <div className="text-sm text-gray-400">Customer Rating</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600">1950+</div>
                <div className="text-sm text-gray-400">Reviews</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-orange-600/20 to-transparent p-12 rounded-3xl backdrop-blur-sm border border-white/10">
              <div className="aspect-[3/4] bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto bg-white/10 rounded-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-orange-600 rounded-full"></div>
                  </div>
                  <p className="text-gray-400">Product Image</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-orange-600 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-72 h-72 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
