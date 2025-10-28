import { createContext, useContext, useState } from "react";

type ShoppingCartContext ={
    getItemQuantity : (id:number)=> void
    increaseCartQuantity : (id:number)=> void
    decreaseCartQuantity : (id:number)=> void
    removeFromCart : (id:number)=> void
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
    const [cartItems, setCartItems] = useState<cartItem[]>([]);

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
        <ShoppingCartContext.Provider value={{getItemQuantity,increaseCartQuantity,decreaseCartQuantity,removeFromCart}}>
            {children}
        </ShoppingCartContext.Provider>
    );
}