import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShoppingCardContext } from '../../../../contex'
import { useNavigate } from 'react-router-dom'


const Productdetailes = () => {
  const { id } = useParams()
  const [loading, setloading] = useState(true)
  const { ProductDetailes, setProductDetailes, additems } = useContext(ShoppingCardContext)
  const navigate = useNavigate()

  function handleCart() {
    additems(ProductDetailes)
    navigate(`/cart`)
  }
  async function GetSingleProduct() {
    try {
      const getData = await fetch(`https://dummyjson.com/products/${id}`)
      const Result = await getData.json()
      if (Result) {
        setProductDetailes(Result)
      }
    } catch (error) {
      console.error("Error Occure while fetching data", error)
    }
    finally {
      setloading(false)
    }


  }

  useEffect(() => {
    GetSingleProduct()
  }, [id])
  if (loading) {
    return (

      <div className='flex justify-center items-center h-screen'>
        <h1 className='text-5xl text-blue-950'>Please wait Loading data......</h1>
      </div>
    )
  }
  return (
    <div className='flex justify-center items-center'>
      <div className='flex justify-center items-center shadow-lg mt-10 p-3.5'>

        <div className=''>
          <img className='h-[500px]' src={ProductDetailes.thumbnail} alt="" />
        </div>
        <div className='space-y-3.5'>
          <h1 className='text-5xl w-2xl text-blue-900'>{ProductDetailes.title}</h1>
          <h1 className='w-2xl text-2xl font-medium text-blue-500'>{ProductDetailes.description}</h1>
          <h1 className=' font-medium'>Brand : {ProductDetailes.brand}</h1>
          <h1> <span className='text-orange-300'>&#x2605;</span>{ProductDetailes.rating}</h1>
          <p>${ProductDetailes.price}</p>
          <button onClick={handleCart} className=' cursor-pointer p-3.5 bg-blue-950 text-white rounded-2xl shadow-lg'>Add to Cart </button>
        </div>
      </div>
    </div>
  )

}

export default Productdetailes
