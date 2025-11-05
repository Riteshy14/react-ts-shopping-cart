import { useShoppingCart } from "../context/ShoppingCartContext";
import { CartItem } from "./CartItem";
import storeitems from "../data/items.json";

type ShoppingCartProps = {
  isOpen: boolean;
};

export function ShoppingCart({ isOpen }: ShoppingCartProps) {
  const { closeCart, cartItems } = useShoppingCart();

  const total = cartItems.reduce((sum, cartItem) => {
    const item = storeitems.find(i => i.id === cartItem.id);
    return sum + (item?.price || 0) * cartItem.quantity;
  }, 0);

  return (
    <div
      className={`fixed inset-0 z-30 bg-opacity-50 transition-opacity duration-300 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
      onClick={closeCart}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-0 right-0 z-40 w-96 h-screen transition-transform duration-300 bg-gray-50 dark:bg-gray-800 shadow-lg
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="h-full px-4 py-6 overflow-y-auto flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold dark:text-white">Your Cart</h2>
            <button
              onClick={closeCart}
              className="text-red-400 border border-red-400 rounded-full w-7 h-7 flex items-center justify-center hover:bg-red-400 hover:text-white transition"
            >
              ×
            </button>
          </div>

          <div className="flex-grow space-y-3">
            {cartItems.length > 0 ? (
              cartItems.map((item) => <CartItem key={item.id} {...item} />)
            ) : (
              <p className="text-gray-400 text-center mt-10">Your cart is empty</p>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="border-t border-gray-600 pt-4 mt-4 text-right dark:text-white font-semibold text-lg">
              Total: ₹ {total.toLocaleString("en-IN")}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
