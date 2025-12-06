import { Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="text-2xl font-bold tracking-tight">
                <span className="bg-white text-black px-3 py-2">DMD</span>
                <span className="ml-2 text-xs">CLOTHING</span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-4">About DMD Clothing</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Premium trousers, consciously crafted in small batches using natural fabrics and meticulous finishing.
              Slow fashion ethics, timeless silhouettes, and everyday comfort—made in <span className="text-orange-600 font-semibold">India</span> for people and the planet.
            </p>

            <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium transition transform hover:scale-105">
              Shop Trousers
            </button>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">SHOP</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  All Trousers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Formal
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Casual
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Collections
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">HELP</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Terms & Condition
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">ABOUT</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-600 transition">
                  Sustainability
                </a>
              </li>
            </ul>

            <h3 className="text-lg font-bold mb-6">CONTACT</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4" />
                <span>+91-9748644687</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="w-4 h-4" />
                <span>dmdco.online@gmail.com</span>
              </li>
            </ul>

            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-orange-600 rounded-full flex items-center justify-center transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-orange-600 rounded-full flex items-center justify-center transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-orange-600 rounded-full flex items-center justify-center transition">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 DMD Clothing — Made consciously in India.
            </p>

            <div className="flex items-center gap-4 flex-wrap justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Visa_2021.svg" alt="Visa" className="h-6 opacity-60" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-60" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg" alt="Razorpay" className="h-6 opacity-60" />
              <span className="text-gray-400 text-sm">& more</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
