import { ShoppingCart } from "lucide-react";
import { useShoppingCart } from "../context/ShoppingCartContext";

type StoreItemProps = {
  id: number;
  name: string;
  price: number;
  imgUrl: string;
};

export function StoreItem({ id, name, price, imgUrl }: StoreItemProps) {

  const {getItemQuantity,decreaseCartQuantity,increaseCartQuantity,removeFromCart} = useShoppingCart()

  const quantity = getItemQuantity(id) ?? 0;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition transform hover:-translate-y-1 w-full max-w-sm mx-auto">
      <div className="h-56 w-full flex items-center justify-center bg-gray-100">
        <img
          src={imgUrl}
          alt={name}
          className="h-full w-full object-contain p-4"
        />
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
          <p className="text-blue-600 font-semibold">
            ₹{price.toLocaleString("en-IN")}
          </p>
        </div>

        {quantity === 0 ? (
          <button onClick={()=> increaseCartQuantity(id)} className="flex cursor-pointer items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <button onClick={()=> decreaseCartQuantity(id)} className="px-3 py-1 bg-gray-200 rounded-md text-lg font-semibold hover:bg-gray-300">
                −
              </button>
              <span className="text-gray-800 text-md">{quantity} in cart</span>
              <button onClick={()=> increaseCartQuantity(id)} className="px-3 py-1 bg-gray-200 rounded-md text-lg font-semibold hover:bg-gray-300">
                +
              </button>
            </div>

            <button onClick={()=> removeFromCart(id)} className="bg-red-500 text-white text-sm py-1 px-3 rounded-md hover:bg-red-600 transition">
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
