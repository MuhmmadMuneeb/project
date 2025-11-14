import React from 'react'
import { useNavigate } from 'react-router-dom'
const Producttile = ({ product }) => {
    const navigate=useNavigate()
    function handledetailesid(getid){
        console.log(getid)
        navigate(`/product-detailes/${getid}`)
        

    }
    return (
        <div>
            <div className='bg-white p-5 space-y-2.5 h-[500px] rounded-2xl hover:scale-105 transition ease-in hover:shadow-lg shadow-2xl flex flex-col justify-center items-center relative '>
                <div className=''>
                    <img className='h-64 ' src={product.images} alt="" />
                </div>
                <div className='space-y-3.5'>
                    <h1 className='text-2xl '>{product.title}</h1>
                    <p className='text-sm line-clamp-2'>{product.description}</p>
                </div>
                <div className='w-full flex justify-between items-center'>
                    <div>${product.price}</div>
                    <div className='text-yellow-300'>
                        &#9733; {product.rating}
                    </div>
                </div>
                <div className='flex justify-center items-center w-full'>
                    <button onClick={()=> handledetailesid(product?.id)} className='w-full rounded-2xl text-white p-2.5 text-center bg-blue-500 hover:scale-110 transition ease-in cursor-pointer'>More Detailes</button>
                </div>
                <div className='absolute top-2.5 left-3.5 bg-blue-500 text-white p-1.5 rounded-md'>
                    {product.category}
                </div>
            </div>

        </div>
    )
}

export default Producttile
