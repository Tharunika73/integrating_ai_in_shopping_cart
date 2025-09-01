import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/UI/Button';
import { Modal } from '../components/UI/Modal';

interface CartPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({ isOpen, onClose }) => {
  const { 
    items, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getTotalItems, 
    getTotalPrice 
  } = useCart();

  const handleQuantityChange = (productId: string, size: string, newQuantity: number) => {
    updateQuantity(productId, size, newQuantity);
  };

  const handleRemoveItem = (productId: string, size: string) => {
    removeItem(productId, size);
  };

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const taxAmount = Math.round(totalPrice * 0.12);
  const finalTotal = totalPrice + taxAmount;

  if (items.length === 0) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Shopping Cart"
        size="lg"
      >
        <div className="text-center py-12">
          <ShoppingBag className="mx-auto h-20 w-20 text-gray-300 mb-6" />
          <h3 className="text-xl font-medium text-gray-900 mb-3">Your cart is empty</h3>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">
            Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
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
      title={`Shopping Cart`}
      size="lg"
    >
      <div className="space-y-6">
        {/* Cart Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {totalItems} {totalItems === 1 ? 'Item' : 'Items'} in Cart
          </h2>
          <button
            onClick={clearCart}
            className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
          >
            Clear All
          </button>
        </div>

        {/* Cart Items */}
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.size}`}
              className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              {/* Product Image */}
              <div className="flex-shrink-0">
                <img
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0 space-y-1">
                <h3 className="font-medium text-gray-900 truncate">
                  {item.product.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {item.product.category} • {item.product.style}
                </p>
                <p className="text-sm text-gray-500 capitalize">
                  Color: {item.product.color} • Size: {item.size}
                </p>
                <div className="flex items-center space-x-4">
                  <p className="font-semibold text-gray-900">
                    ₹{item.product.price}
                  </p>
                  <p className="text-sm text-gray-500">
                    Total: ₹{item.product.price * item.quantity}
                  </p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(item.product.id, item.size, item.quantity - 1)}
                    className="p-2 hover:bg-gray-50 transition-colors"
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item.product.id, item.size, item.quantity + 1)}
                    className="p-2 hover:bg-gray-50 transition-colors"
                    disabled={item.quantity >= 10}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemoveItem(item.product.id, item.size)}
                  className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="border-t pt-6 space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal ({totalItems} items)</span>
                <span className="font-medium">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (12%)</span>
                <span className="font-medium">₹{taxAmount}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-blue-600">₹{finalTotal}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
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
              className="flex-1"
              onClick={() => {
                // In a real app, this would navigate to checkout
                alert(`Proceeding to checkout with ${totalItems} items worth ₹${finalTotal}`);
              }}
            >
              Proceed to Checkout
            </Button>
          </div>

          {/* Additional Info */}
          <div className="text-center text-xs text-gray-500 pt-2">
            <p>🔒 Secure checkout • 📦 Free shipping on all orders • 🔄 Easy returns</p>
          </div>
        </div>
      </div>
    </Modal>
  );
};