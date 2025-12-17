import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, Heart, Star, Truck, Shield } from 'lucide-react';
import { Product } from '../types';

export const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart, wishlist, toggleWishlist } = useStore();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    const found = products.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setActiveImage(found.images[0]);
    }
  }, [id, products]);

  if (!product) return <div className="p-10 text-center">Loading...</div>;

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-2xl shadow-sm">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-200">
            <img src={activeImage} alt={product.title} className="w-full h-full object-contain" />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 ${activeImage === img ? 'border-blue-500' : 'border-gray-200'}`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center bg-green-600 text-white px-2 py-0.5 rounded text-sm font-bold">
              {product.rating} <Star size={12} className="ml-1 fill-white" />
            </div>
            <span className="text-gray-500 text-sm">{product.reviewsCount} Ratings & Reviews</span>
          </div>

          <div className="mb-6">
            <div className="flex items-end gap-3 mb-1">
              <span className="text-4xl font-bold text-gray-900">₹{product.price}</span>
              <span className="text-xl text-gray-400 line-through">₹{product.mrp}</span>
              <span className="text-green-600 font-bold">{product.discount}% OFF</span>
            </div>
            <p className="text-xs text-gray-500">Inclusive of all taxes</p>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
              <Truck className="text-blue-500" />
              <div>
                <p className="font-bold text-sm text-gray-800">Free Delivery</p>
                <p className="text-xs text-gray-500">By {new Date(Date.now() + 5 * 86400000).toDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
              <Shield className="text-green-500" />
              <div>
                <p className="font-bold text-sm text-gray-800">1 Year Warranty</p>
                <p className="text-xs text-gray-500">Brand Warranty</p>
              </div>
            </div>
          </div>

          <div className="mt-auto flex gap-4">
             <button 
               onClick={() => addToCart(product)}
               className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
             >
               <ShoppingCart size={20} /> Add to Cart
             </button>
             <button 
               onClick={() => { addToCart(product); navigate('/cart'); }}
               className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200"
             >
               Buy Now
             </button>
             <button 
               onClick={() => toggleWishlist(product.id)}
               className={`p-3 rounded-xl border-2 transition-colors ${isWishlisted ? 'border-red-500 bg-red-50 text-red-500' : 'border-gray-200 hover:border-gray-400 text-gray-400'}`}
             >
               <Heart size={24} className={isWishlisted ? 'fill-red-500' : ''} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
