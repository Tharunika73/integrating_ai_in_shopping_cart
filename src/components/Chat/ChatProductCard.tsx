import React from 'react';
import { Product } from '../../types';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { cn } from '../../utils/cn';

interface ChatProductCardProps {
  product: Product;
}

export const ChatProductCard: React.FC<ChatProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    const defaultSize = product.sizes[0];
    addItem(product, defaultSize);
  };

  const handleWishlistToggle = () => {
    toggleItem(product);
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
      <div className="flex space-x-3">
        {/* Product Image */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-16 h-16 object-cover rounded-md flex-shrink-0"
        />

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 text-sm truncate">
            {product.name}
          </h4>
          <p className="text-xs text-gray-500">
            {product.category} • {product.style}
          </p>
          <p className="text-xs text-gray-500 capitalize">
            {product.color} • Sizes: {product.sizes.slice(0, 2).join(', ')}
          </p>
          <p className="font-semibold text-gray-900 text-sm mt-1">
            ₹{product.price}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-1">
          <button
            onClick={handleWishlistToggle}
            className={cn(
              "p-1.5 rounded-full border transition-colors",
              isWishlisted 
                ? "border-red-300 bg-red-50 text-red-500" 
                : "border-gray-300 hover:bg-gray-50 text-gray-500"
            )}
          >
            <Heart className={cn("w-3 h-3", isWishlisted && "fill-current")} />
          </button>
          
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="p-1.5 rounded-full border border-blue-300 bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors disabled:opacity-50"
          >
            <ShoppingCart className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};