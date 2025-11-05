import { useShoppingCart } from "../context/ShoppingCartContext"
import storeitems from '../data/items.json'

type CartItemProp = {
    id: number
    quantity: number
}

export function CartItem({ id, quantity }: CartItemProp) {
    const { removeFromCart } = useShoppingCart()
    const item = storeitems.find(i => i.id === id)
    if (item == null) return null

    return (
        <div className="gap-2 flex items-center w-auto">
            <img
                src={item.imgUrl}
                width="105px"
                height="75px"
                className="object-cover py-2"
            />
            <div>
                <div className="text-white py-1">
                    {item.name}{" "}
                    {quantity > 1 && <span>{quantity}x</span>}
                </div>
                <div className="text-white">
                    ₹ {item.price.toLocaleString("en-IN")}
                </div>
            </div>
            <div className="mr-0 pr-0 flex gap-2 ml-auto">
                <div className="text-white">
                    ₹ {(item.price * quantity).toLocaleString("en-IN")}
                </div>
                <button
                    onClick={() => removeFromCart(item.id)}
                    className="w-5 text-red-400 border-2 border-white rounded-xl cursor-pointer"
                >
                    x
                </button>
            </div>
        </div>
    )
}
