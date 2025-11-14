import React, { useContext } from 'react'
import { ShoppingCardContext } from '../../contex'
import Producttile from '../../components/producttile/Producttile'

const Productlist = () => {
    const { ListofProduct, loading } = useContext(ShoppingCardContext)
    console.log(ListofProduct)
    if (loading) {
        return (

            <div className='flex justify-center items-center h-screen'>
                <h1 className='text-5xl text-blue-950'>Please wait Loading data......</h1>
            </div>
        )
    }
    return (
        <section className='' >
            <h2 className='text-5xl text-blue-950 text-center'> Products</h2>
            <div className=' shadow-md  grid grid-cols-3 gap-6 p-10'>
                {
                    ListofProduct.length > 0 ?
                        ListofProduct.map((singleProduct) => (
                            <Producttile key={singleProduct.id} product={singleProduct} />
                        ))
                        : <p>Product Not Founded</p>

                }

            </div>
        </section>
    )
}

export default Productlist
