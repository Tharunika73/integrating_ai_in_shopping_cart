import React from 'react';
import { Heart, ShoppingCart, Trash2, ArrowLeft, Eye } from 'lucide-react';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/UI/Button';
import { Modal } from '../components/UI/Modal';

interface WishlistPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ isOpen, onClose }) => {
  const { items, removeItem, clearWishlist } = useWishlist();
  const { addItem: addToCart } = useCart();

  const handleAddToCart = (product: any) => {
    const defaultSize = product.sizes[0];
    addToCart(product, defaultSize);
    
    // Show success feedback
    alert(`${product.name} added to cart!`);
  };

  const handleRemoveFromWishlist = (productId: string) => {
    removeItem(productId);
  };

  if (items.length === 0) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="My Wishlist"
        size="lg"
      >
        <div className="text-center py-12">
          <Heart className="mx-auto h-20 w-20 text-gray-300 mb-6" />
          <h3 className="text-xl font-medium text-gray-900 mb-3">Your wishlist is empty</h3>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">
            Save items you love by clicking the heart icon on any product!
          </p>
          <Button onClick={onClose} className="flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="My Wishlist"
      size="lg"
    >
      <div className="space-y-6">
        {/* Wishlist Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {items.length} {items.length === 1 ? 'Item' : 'Items'} Saved
          </h2>
          <button
            onClick={clearWishlist}
            className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
          >
            Clear All
          </button>
        </div>

        {/* Wishlist Items */}
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {items.map((product) => (
            <div
              key={product.id}
              className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              {/* Product Image */}
              <div className="flex-shrink-0">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-24 h-24 object-cover rounded-md"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0 space-y-2">
                <h3 className="font-semibold text-gray-900 truncate text-base">
                  {product.name}
                </h3>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">
                    {product.category} • {product.style}
                  </p>
                  <p className="text-sm text-gray-600 capitalize">
                    Color: {product.color}
                  </p>
                  <p className="text-sm text-gray-600">
                    Available sizes: {product.sizes.join(', ')}
                  </p>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <p className="text-xl font-bold text-gray-900">
                    ₹{product.price}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {product.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {product.stock < 10 && product.stock > 0 && (
                  <p className="text-orange-600 text-sm font-medium">
                    Only {product.stock} left in stock!
                  </p>
                )}
                {product.stock === 0 && (
                  <p className="text-red-600 text-sm font-medium">
                    Out of stock
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col space-y-2">
                <Button
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  className="flex items-center space-x-1 whitespace-nowrap"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </Button>
                
                <button
                  onClick={() => handleRemoveFromWishlist(product.id)}
                  className="flex items-center space-x-1 px-3 py-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors text-sm border border-red-200"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="border-t pt-6">
          <div className="flex space-x-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Button>
            <Button
              onClick={() => {
                // Move all wishlist items to cart
                items.forEach(product => {
                  if (product.stock > 0) {
                    handleAddToCart(product);
                  }
                });
                clearWishlist();
                onClose();
              }}
              className="flex-1"
              disabled={items.every(item => item.stock === 0)}
            >
              Add All to Cart
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};