import { createContext, useContext, useEffect, useState } from "react";


export const ShoppingCardContext = createContext(null)

export function ShoppingCardProvider({ children }) {
    const [loading, setloading] = useState(true)
    const [ListofProduct, setListodProduct] = useState([])
    const [cartlist, setcart] = useState([])
   
    const [ProductDetailes, setProductDetailes] = useState(null)

    function additems(product) {
        setcart((prev) => {
            const existing = prev.find((item) => item.id === product.id)
            console.log("i m called")
            if (existing) {
                return prev.map((item) => (
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 }
                        : item
                ))
            }
            else {
                return [...prev, { ...product, quantity: 1 }]
            }
        })
    }

    function increaseItem(id) {
        console.log("increased")
        setcart((prev) => (
            prev.map((item) => (
                item.id === id ? { ...item, quantity: item.quantity + 1 }
                : item
            ))
            
        ))
    }
    function DecreaseItem(id) {
        console.log("decreased")
        setcart((prev) => (
            prev.map((item) => (
                item.id === id ? { ...item, quantity: Math.max(1,item.quantity - 1) }
                    : item
            ))

        ))
    }



    async function fetchlistofproduct() {
        const apiResponse = await fetch('https://dummyjson.com/products')
        const result = await apiResponse.json()
        console.log(result)
        if (result && result.products) {
            setListodProduct(result?.products)
            setloading(false)
        }
    }


    useEffect(() => {
        fetchlistofproduct()
    }, [])
    console.log(ListofProduct)
    return (
        <ShoppingCardContext.Provider value={{ ListofProduct, loading, ProductDetailes, setProductDetailes, setloading, cartlist, additems,increaseItem ,DecreaseItem}}>
            {children}
        </ShoppingCardContext.Provider>
    )
}