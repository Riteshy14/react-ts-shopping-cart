import { createContext, useContext, useState } from "react";
import { ShoppingCart } from "../component/ShoppingCart";
import { useLocalStorage } from "../hooks/UseLocalStorage";

type ShoppingCartContext ={
    openCart : ()=> void
    closeCart : ()=> void
    getItemQuantity : (id:number)=> void
    increaseCartQuantity : (id:number)=> void
    decreaseCartQuantity : (id:number)=> void
    removeFromCart : (id:number)=> void
    cartQuantity : number
    cartItems : cartItem[] 
}

type cartItem={
    id:number
    quantity:number
}

const ShoppingCartContext = createContext({} as ShoppingCartContext);

export function useShoppingCart() {
    return useContext(ShoppingCartContext);
}

export function ShoppingCartProvider({ children }:{children:React.ReactNode}) {
    const [cartItems, setCartItems] = useLocalStorage<cartItem[]>("shopping-cart",[]);
    const [isOpen, setisoPen] = useState(false);



    const openCart = ()=> setisoPen(true);
    const closeCart = ()=> setisoPen(false);
    const cartQuantity = cartItems.reduce((quantity, item)=> item.quantity + quantity,0)

    function getItemQuantity(id:number){
        return cartItems.find(item => item.id === id ) ?.quantity || 0
    } 

    function increaseCartQuantity(id:number){
        setCartItems(currItems =>{
            if(currItems.find(item => item.id === id) == null){
                return [...currItems, {id,quantity:1}]
            }else{
                return currItems.map(item => {
                    if(item.id === id){
                        return {...item, quantity:item.quantity +1}
                    }else{
                        return item
                    }
                })
            }
        })
    }

    function decreaseCartQuantity(id:number){
        setCartItems(curritems => {
            if(curritems.find(item => item.id === id)?.quantity === 1){
                return curritems.filter(item => item.id !== id)
            }else{
                return curritems.map(item => {
                    if(item.id === id){
                        return {...item, quantity: item.quantity -1}
                    }else{
                        return item
                    }
                })
            }
        })
    }

    function removeFromCart(id:number){
        setCartItems(curritem => {
            return curritem.filter(item => item.id !== id)
        })
    }

    return (
        <ShoppingCartContext.Provider value={{getItemQuantity,increaseCartQuantity,decreaseCartQuantity,removeFromCart,openCart,closeCart,cartItems,cartQuantity}}>
            {children}
            <ShoppingCart isOpen={isOpen}/>
        </ShoppingCartContext.Provider>
    );
}