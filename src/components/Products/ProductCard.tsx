import React from 'react';
import { Product } from '../../types';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Button } from '../UI/Button';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { cn } from '../../utils/cn';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onQuickView 
}) => {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Default to the first available size
    const defaultSize = product.sizes[0];
    addItem(product, defaultSize);
    
    // Show success feedback
    const button = e.currentTarget as HTMLButtonElement;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.backgroundColor = '#10b981';
    
    setTimeout(() => {
      button.textContent = originalText;
      button.style.backgroundColor = '';
    }, 1500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickView?.(product);
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay actions */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-x-2">
            <Button
              size="sm"
              onClick={handleQuickView}
              className="bg-white text-gray-900 hover:bg-gray-100 flex items-center space-x-1"
            >
              <Eye className="w-4 h-4" />
              <span>Quick View</span>
            </Button>
          </div>
        </div>

        {/* Wishlist button - top right */}
        <button 
          onClick={handleWishlistToggle}
          className={cn(
            "absolute top-3 right-3 p-2 rounded-full transition-all duration-200 shadow-md",
            isWishlisted 
              ? "bg-red-500 text-white hover:bg-red-600" 
              : "bg-white text-gray-700 hover:bg-gray-100 opacity-0 group-hover:opacity-100"
          )}
        >
          <Heart className={cn(
            "w-4 h-4",
            isWishlisted && "fill-current"
          )} />
        </button>

        {/* Stock status */}
        {product.stock < 10 && product.stock > 0 && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded text-xs font-medium">
            Only {product.stock} left
          </div>
        )}
        
        {product.stock === 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm leading-tight">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500">
            {product.category} • {product.style}
          </p>
          <p className="text-xs text-gray-600 capitalize">
            Color: {product.color}
          </p>
        </div>

        <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Sizes available */}
        <div className="text-xs text-gray-500">
          <span>Available sizes: </span>
          <span className="font-medium">
            {product.sizes.slice(0, 4).join(', ')}
            {product.sizes.length > 4 && '...'}
          </span>
        </div>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-900">
              ₹{product.price}
            </span>
            <span className="text-xs text-green-600">Free shipping</span>
          </div>
          
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex items-center space-x-1 px-4 py-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </Button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 pt-2">
          {product.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs capitalize"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};