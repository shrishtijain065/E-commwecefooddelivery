import React, { useState } from 'react'
import { FaLeaf, FaDrumstickBite, FaStar, FaMinus, FaPlus, FaShoppingCart, FaCheck } from "react-icons/fa"
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/userSlice'

function FoodCard({ data }) {
  const [quantity, setQuantity] = useState(1) // Default 1 for easier adding
  const dispatch = useDispatch()
  const { cartItems } = useSelector(state => state.user)

  if (!data) return null
  const isInCart = cartItems.some(i => i.id === data._id)

  return (
    <div className='group relative w-full max-w-[300px] bg-white rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(139,0,0,0.12)] transition-all duration-500 overflow-hidden flex flex-col border border-gray-50'>
      
      {/* Image Section */}
      <div className='relative h-60 overflow-hidden m-3 rounded-[2rem]'>
        <img
          src={data.image || "/placeholder.jpg"}
          alt={data.name}
          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
        />
        
        {/* Top Badges */}
        <div className='absolute top-3 left-3 flex flex-col gap-2'>
          <div className='bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl shadow-sm text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5'>
            <div className={`w-2 h-2 rounded-full ${data.foodType === "veg" ? "bg-green-500" : "bg-red-600"}`}></div>
            {data.foodType}
          </div>
          
          {data.isBestSeller && (
            <div className='bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-[9px] font-black px-3 py-1 rounded-xl shadow-lg uppercase tracking-tighter'>
              🔥 Best Seller
            </div>
          )}
        </div>

        {/* Floating Price Tag */}
        <div className='absolute bottom-3 right-3 bg-[#8B0000] text-white px-4 py-1.5 rounded-2xl text-sm font-black shadow-lg'>
          ₹{data.price}
        </div>

        {/* Quick Rating Badge */}
        <div className='absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm'>
          <FaStar className="text-yellow-500" size={10} />
          <span className='text-[11px] font-bold text-gray-800'>{data.rating?.average || 4.2}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className='px-6 pb-6 pt-2 flex-1 flex flex-col justify-between'>
        <div>
          <h2 className='font-black text-gray-800 text-xl tracking-tight leading-tight group-hover:text-[#8B0000] transition-colors truncate'>
            {data.name}
          </h2>
          <p className='text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1'>
            {data.category || "Main Course"}
          </p>
        </div>

        {/* Interaction Section */}
        <div className='mt-6 flex flex-col gap-4'>
          
          <div className='flex items-center justify-between'>
            {/* Quantity Selector */}
            <div className='flex items-center bg-gray-50 rounded-2xl p-1 border border-gray-100'>
              <button
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                className='w-8 h-8 flex items-center justify-center rounded-xl bg-white text-gray-400 hover:text-[#8B0000] shadow-sm transition-all active:scale-90'
              >
                <FaMinus size={10} />
              </button>
              <span className='px-4 text-sm font-black text-gray-700'>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className='w-8 h-8 flex items-center justify-center rounded-xl bg-white text-gray-400 hover:text-[#8B0000] shadow-sm transition-all active:scale-90'
              >
                <FaPlus size={10} />
              </button>
            </div>

            {/* Total Mini-calc */}
            <div className='text-right'>
              <p className='text-[10px] font-bold text-gray-300 uppercase tracking-widest'>Total</p>
              <p className='text-lg font-black text-gray-800 tracking-tighter'>₹{data.price * quantity}</p>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => {
              dispatch(addToCart({
                id: data._id,
                name: data.name,
                price: data.price,
                image: data.image,
                shop: data.shop,
                quantity,
                foodType: data.foodType
              }))
            }}
            disabled={isInCart}
            className={`w-full flex items-center justify-center gap-3 py-4 rounded-[1.5rem] text-sm font-black uppercase tracking-widest transition-all duration-300 transform active:scale-95 shadow-lg
              ${isInCart 
                ? "bg-gray-100 text-gray-400 cursor-default" 
                : "bg-gradient-to-r from-[#8B0000] to-[#ff4d2d] text-white hover:shadow-[0_10px_25px_rgba(139,0,0,0.3)] hover:-translate-y-1"
              }`}
          >
            {isInCart ? (
              <><FaCheck size={14} /> In Cart</>
            ) : (
              <><FaShoppingCart size={14} /> Add to Basket</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default FoodCard