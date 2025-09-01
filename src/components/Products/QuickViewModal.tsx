import React, { useState } from 'react';
import { X, ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { Button } from '../UI/Button';
import { cn } from '../../utils/cn';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  // Reset state when product changes
  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setQuantity(1);
    }
  }, [product]);

  if (!product || !isOpen) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addItem(product, selectedSize, quantity);
    alert(`${product.name} added to cart!`);
    onClose();
  };

  const handleWishlistToggle = () => {
    toggleItem(product);
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <div className="flex items-center space-x-2">
            <Eye className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">Product Details</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 border">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Product Features */}
              <div className="grid grid-cols-3 gap-4 text-center bg-gray-50 p-4 rounded-lg">
                <div className="flex flex-col items-center space-y-2">
                  <Truck className="w-6 h-6 text-green-600" />
                  <span className="text-xs text-gray-600 font-medium">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <RotateCcw className="w-6 h-6 text-blue-600" />
                  <span className="text-xs text-gray-600 font-medium">Easy Returns</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <Shield className="w-6 h-6 text-purple-600" />
                  <span className="text-xs text-gray-600 font-medium">Secure Payment</span>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <span className="ml-2 text-sm text-gray-600">(4.8) • 127 reviews</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 mb-4">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    product.stock > 10 ? "bg-green-100 text-green-800" :
                    product.stock > 0 ? "bg-orange-100 text-orange-800" :
                    "bg-red-100 text-red-800"
                  )}>
                    {product.stock > 10 ? 'In Stock' : 
                     product.stock > 0 ? `Only ${product.stock} left` : 
                     'Out of Stock'}
                  </span>
                </div>
                <p className="text-4xl font-bold text-blue-600 mb-6">
                  ₹{product.price}
                  <span className="text-sm text-gray-500 font-normal ml-2">
                    (inclusive of all taxes)
                  </span>
                </p>
              </div>

              {/* Category and Style */}
              <div className="flex flex-wrap gap-2">
                <div className="bg-blue-50 px-3 py-2 rounded-full">
                  <span className="text-sm font-medium text-blue-700">{product.category}</span>
                </div>
                <div className="bg-purple-50 px-3 py-2 rounded-full">
                  <span className="text-sm font-medium text-purple-700">{product.style}</span>
                </div>
                <div className="bg-green-50 px-3 py-2 rounded-full">
                  <span className="text-sm font-medium text-green-700 capitalize">{product.color}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Tags */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Features & Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm capitalize border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Select Size</h3>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'py-3 px-4 border rounded-lg text-sm font-medium transition-all duration-200',
                        selectedSize === size
                          ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-200'
                          : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="w-16 text-center font-semibold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    disabled={quantity >= 10}
                  >
                    +
                  </button>
                  <span className="text-sm text-gray-500">
                    (Max 10 per order)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="w-full flex items-center justify-center space-x-2"
                  size="lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart - ₹{product.price * quantity}</span>
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleWishlistToggle}
                  className={cn(
                    "w-full flex items-center justify-center space-x-2",
                    isWishlisted && "border-red-300 text-red-600 hover:bg-red-50"
                  )}
                  size="lg"
                >
                  <Heart className={cn("w-5 h-5", isWishlisted && "fill-current")} />
                  <span>{isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
                </Button>
              </div>

              {/* Additional Info */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <h4 className="font-semibold text-gray-900 mb-2">Product Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Material:</span>
                      <span className="font-medium">Premium Cotton</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Care:</span>
                      <span className="font-medium">Machine Wash</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery:</span>
                      <span className="font-medium text-green-600">2-3 Days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Return:</span>
                      <span className="font-medium">30 Days</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};