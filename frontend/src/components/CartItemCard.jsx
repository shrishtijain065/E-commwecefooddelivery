import React from 'react'
import { FaMinus, FaPlus } from "react-icons/fa6";
import { HiOutlineTrash } from "react-icons/hi2";
import { useDispatch } from 'react-redux';
import { removeCartItem, updateQuantity } from '../redux/userSlice';

function CartItemCard({ data }) {
  const dispatch = useDispatch()

  const handleIncrease = (id, currentQty) => {
    dispatch(updateQuantity({ id, quantity: currentQty + 1 }))
  }

  const handleDecrease = (id, currentQty) => {
    if (currentQty > 1) {
      dispatch(updateQuantity({ id, quantity: currentQty - 1 }))
    }
  }

  return (
    <div className='group flex items-center justify-between bg-white p-5 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500'>
      
      {/* Left: Product Info */}
      <div className='flex items-center gap-5'>
        <div className='relative w-24 h-24 overflow-hidden rounded-[1.5rem] shadow-inner border border-gray-100'>
          <img 
            src={data.image} 
            alt={data.name} 
            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
          />
        </div>
        
        <div className='flex flex-col gap-1'>
          <h1 className='font-black text-gray-800 text-lg tracking-tight leading-tight'>
            {data.name}
          </h1>
          <p className='text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]'>
            Unit Price: ₹{data.price}
          </p>
          <div className='mt-1 flex items-center gap-2'>
            <span className='px-3 py-1 bg-[#8B0000]/5 text-[#8B0000] text-sm font-black rounded-lg'>
              ₹{data.price * data.quantity}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Controls */}
      <div className='flex items-center gap-4 bg-gray-50 p-2 rounded-3xl border border-gray-100'>
        
        {/* Quantity Toggles */}
        <div className='flex items-center bg-white rounded-2xl p-1 shadow-sm'>
          <button 
            className='w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#8B0000] transition-colors active:scale-90' 
            onClick={() => handleDecrease(data.id, data.quantity)}
          >
            <FaMinus size={10} />
          </button>
          
          <span className='w-8 text-center text-sm font-black text-gray-800'>
            {data.quantity}
          </span>
          
          <button 
            className='w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#8B0000] transition-colors active:scale-90' 
            onClick={() => handleIncrease(data.id, data.quantity)}
          >
            <FaPlus size={10} />
          </button>
        </div>

        {/* Delete Button */}
        <button 
          className="w-10 h-10 flex items-center justify-center bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300 shadow-sm active:scale-95"
          onClick={() => dispatch(removeCartItem(data.id))}
        >
          <HiOutlineTrash size={20} />
        </button>
      </div>
    </div>
  )
}

export default CartItemCard