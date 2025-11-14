import React, { useContext } from 'react'
import { ShoppingCardContext } from '../../../contex'



const Cardlist = () => {
  const { cartlist, DecreaseItem, increaseItem } = useContext(ShoppingCardContext)


  return (
    <div className='flex flex-col justify-center items-center'>
      {cartlist && cartlist.length > 0 ? (
        cartlist.map(item => (
          <div key={item.id} className='flex items-center shadow-lg w-2xl'>
            <div>
              <img className='h-52' src={item.images} alt="" />
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
              <p>Qty: {item.quantity}</p>
              <p>Total: ${item.price * item.quantity}</p>
            </div>
            <div>
              <button className='mr-3.5 border-2 shadow-lg w-5 cursor-pointer' onClick={() => DecreaseItem(item.id)}>-</button>
              <button className='border-2  shadow-lg w-5 cursor-pointer' onClick={() => increaseItem(item.id)}>+</button>
            </div>
          </div>
        ))
      ) : (
        <h2>Your cart is empty</h2>
      )}



    </div>
  )
}

export default Cardlist
