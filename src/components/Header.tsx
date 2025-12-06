import { Search, Heart, ShoppingCart, Menu } from 'lucide-react';

export default function Header() {
  return (
    <>
      <div className="bg-black text-white text-xs py-2 overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap">
          <div className="flex">
            <span className="inline-block px-8">Payday offer: 50% off sitewide ends in 72 hrs.</span>
            <span className="inline-block px-8">7 days easy return</span>
            <span className="inline-block px-8">Cash On Delivery Available</span>
            <span className="inline-block px-8">Free Shipping</span>
            <span className="inline-block px-8">Additional Discount on Online Payment</span>
            <span className="inline-block px-8">Check Coupon Codes on Checkout Page</span>
          </div>
          <div className="flex">
            <span className="inline-block px-8">Payday offer: 50% off sitewide ends in 72 hrs.</span>
            <span className="inline-block px-8">7 days easy return</span>
            <span className="inline-block px-8">Cash On Delivery Available</span>
            <span className="inline-block px-8">Free Shipping</span>
            <span className="inline-block px-8">Additional Discount on Online Payment</span>
            <span className="inline-block px-8">Check Coupon Codes on Checkout Page</span>
          </div>
        </div>
      </div>

      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Menu className="lg:hidden w-6 h-6 cursor-pointer" />
              <div className="flex items-center">
                <div className="text-2xl font-bold tracking-tight">
                  <span className="bg-black text-white px-2 py-1">DMD</span>
                  <span className="ml-1 text-xs">CLOTHING</span>
                </div>
              </div>

              <nav className="hidden lg:flex space-x-8 ml-12">
                <a href="#" className="text-sm font-medium hover:text-orange-600 transition">Shop</a>
                <a href="#" className="text-sm font-medium hover:text-orange-600 transition">Men</a>
                <a href="#" className="text-sm font-medium hover:text-orange-600 transition">Women</a>
                <a href="#" className="text-sm font-medium hover:text-orange-600 transition">Collections</a>
                <a href="#" className="text-sm font-medium hover:text-orange-600 transition">About</a>
              </nav>
            </div>

            <div className="flex items-center gap-6">
              <Search className="w-5 h-5 cursor-pointer hover:text-orange-600 transition" />
              <Heart className="w-5 h-5 cursor-pointer hover:text-orange-600 transition" />
              <div className="relative cursor-pointer group">
                <ShoppingCart className="w-5 h-5 hover:text-orange-600 transition" />
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
