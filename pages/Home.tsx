import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ChevronRight, Truck, ShieldCheck, Clock, ChevronLeft, ShoppingBag, Percent } from 'lucide-react';

const BANNERS = [
  {
    id: 1,
    type: 'custom_purple',
    bgColor: 'bg-[#d8b4fe]', // Light purple like the image
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    type: 'custom_green',
    bgColor: 'bg-[#8da399]', // Sage green like the image
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    type: 'custom_kitchen',
    bgColor: 'bg-[#f5e6d3]', // Beige
    image: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  }
];

export const Home = () => {
  const { products, categories } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);

  return (
    <div className="space-y-8 pb-10">
      {/* Hero Banner Section (Slider) */}
      <section className="container mx-auto px-4 mt-6">
        <div className="relative group rounded-3xl overflow-hidden shadow-xl h-[250px] md:h-[400px]">
          
          {/* Slides */}
          {BANNERS.map((banner, index) => (
            <div 
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'} ${banner.bgColor}`}
            >
              {banner.type === 'custom_purple' && (
                <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
                   {/* Background Elements */}
                   <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                   
                   <div className="z-10 text-center px-4 w-full max-w-4xl mx-auto flex flex-col items-center">
                      <h2 className="text-2xl md:text-5xl font-black text-[#4c1d95] mb-2 uppercase tracking-tight">
                        Shop Freely with <br/> DeoDap Free Shipping
                      </h2>
                      
                      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-6 md:mt-10">
                         {/* Card 1 */}
                         <div className="bg-white p-4 md:p-6 rounded-2xl shadow-lg flex flex-col items-center min-w-[120px] md:min-w-[160px] transform hover:-translate-y-2 transition-transform">
                            <div className="text-yellow-500 mb-2"><ShoppingBag size={32} /></div>
                            <span className="text-3xl md:text-4xl font-black text-gray-800">₹0</span>
                            <span className="text-sm font-bold text-[#4c1d95] uppercase">Fees</span>
                         </div>
                         {/* Card 2 */}
                         <div className="bg-white p-4 md:p-6 rounded-2xl shadow-lg flex flex-col items-center min-w-[120px] md:min-w-[160px] transform hover:-translate-y-2 transition-transform">
                            <div className="text-purple-500 mb-2"><Percent size={32} /></div>
                            <span className="text-xl md:text-2xl font-black text-gray-800 uppercase">Lowest</span>
                            <span className="text-sm font-bold text-[#4c1d95] uppercase">Price</span>
                         </div>
                      </div>
                      
                      <div className="mt-8 flex gap-6 text-sm font-bold text-[#4c1d95] opacity-80">
                         <span className="flex items-center gap-1"><CheckIcon /> 0 Shipping Fee</span>
                         <span className="flex items-center gap-1"><CheckIcon /> Include All Tax</span>
                         <span className="flex items-center gap-1"><CheckIcon /> No Hidden Charges</span>
                      </div>
                   </div>
                </div>
              )}

              {banner.type === 'custom_green' && (
                <div className="relative h-full w-full flex items-center overflow-hidden">
                   <img src={banner.image} className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-80 mask-image-gradient" alt="Decor" />
                   <div className="absolute inset-0 bg-gradient-to-r from-[#6b7c6a] to-transparent"></div>
                   
                   <div className="z-10 pl-8 md:pl-20 max-w-2xl text-white">
                      <h2 className="text-3xl md:text-6xl font-bold mb-4 leading-tight">
                        AESTHETIC HOME <br/> DECOR ITEMS
                      </h2>
                      <p className="text-lg md:text-xl font-medium mb-8 opacity-90 tracking-wide">GET UP TO 75% OFF</p>
                      <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg">
                        SHOP NOW
                      </button>
                   </div>
                </div>
              )}

              {banner.type === 'custom_kitchen' && (
                 <div className="relative h-full w-full flex items-center overflow-hidden bg-orange-50">
                    <div className="absolute inset-0 flex">
                        <div className="w-1/2 flex flex-col justify-center pl-8 md:pl-20 z-10">
                            <span className="text-orange-600 font-bold tracking-widest uppercase mb-2">Kitchen Essentials</span>
                            <h2 className="text-3xl md:text-5xl font-black text-gray-800 mb-4 leading-none">
                                Upgrade Your <br/> <span className="text-orange-500">Kitchen Life</span>
                            </h2>
                            <p className="text-gray-600 mb-6 max-w-md">Premium quality tools and gadgets to make cooking a breeze.</p>
                            <button className="bg-orange-500 text-white w-fit px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-lg">
                                Explore Collection
                            </button>
                        </div>
                        <div className="w-1/2 relative">
                            <img src={banner.image} className="w-full h-full object-cover" alt="Kitchen" />
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-transparent"></div>
                        </div>
                    </div>
                 </div>
              )}
            </div>
          ))}

          {/* Controls - Styled like the image (White circle, red arrow) */}
          <button 
            onClick={prevSlide} 
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform group-hover:opacity-100 opacity-0 duration-300"
          >
            <ChevronLeft size={24} className="text-red-500 ml-[-2px]" />
          </button>
          <button 
            onClick={nextSlide} 
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform group-hover:opacity-100 opacity-0 duration-300"
          >
            <ChevronRight size={24} className="text-red-500 mr-[-2px]" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
            {BANNERS.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all shadow-sm ${idx === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <div className="flex items-center gap-4">
             <div className="p-3 bg-blue-50 text-blue-600 rounded-full"><Truck size={24} /></div>
             <div>
               <h4 className="font-bold text-gray-800">Free Shipping</h4>
               <p className="text-sm text-gray-500">On all orders above ₹999</p>
             </div>
           </div>
           <div className="flex items-center gap-4">
             <div className="p-3 bg-green-50 text-green-600 rounded-full"><ShieldCheck size={24} /></div>
             <div>
               <h4 className="font-bold text-gray-800">Secure Payment</h4>
               <p className="text-sm text-gray-500">100% secure payment gateway</p>
             </div>
           </div>
           <div className="flex items-center gap-4">
             <div className="p-3 bg-purple-50 text-purple-600 rounded-full"><Clock size={24} /></div>
             <div>
               <h4 className="font-bold text-gray-800">Fast Delivery</h4>
               <p className="text-sm text-gray-500">Delivery within 3-5 days</p>
             </div>
           </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Shop by Category</h2>
          <button className="text-blue-600 text-sm font-semibold flex items-center hover:underline">View All <ChevronRight size={16} /></button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="group cursor-pointer">
              <div className="aspect-square rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all mb-3">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-center font-medium text-gray-700 group-hover:text-blue-600">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="container mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Trending Products</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

const CheckIcon = () => (
  <div className="w-4 h-4 rounded-full bg-[#4c1d95] text-white flex items-center justify-center">
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);
