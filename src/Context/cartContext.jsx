import { createContext, useState } from "react"

 export let cartContext = createContext();

let CartProvider = ({children}) => {

    let [addToCart, setAddToCart] = useState([]);
    

    return (
        <>
          <cartContext.Provider value={{addToCart,setAddToCart}}>
               {children}
          </cartContext.Provider>
        </>
    )
}

export default CartProvider;

