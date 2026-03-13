import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { serverUrl } from '../App'
import { FaBox, FaStar, FaChevronRight, FaReceipt } from 'react-icons/fa'
import { MdPayment, MdCalendarToday } from 'react-icons/md'

function UserOrderCard({ data }) {
  const navigate = useNavigate()
  const [selectedRating, setSelectedRating] = useState({})

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-GB', {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })
  }

  const handleRating = async (itemId, rating) => {
    try {
      await axios.post(
        `${serverUrl}/api/item/rating`,
        { itemId, rating },
        { withCredentials: true }
      )
      setSelectedRating(prev => ({ ...prev, [itemId]: rating }))
    } catch (error) {
      console.log(error)
    }
  }

  // Status-based coloring logic
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'text-green-600 bg-green-50 border-green-100';
      case 'preparing': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'out of delivery': return 'text-purple-600 bg-purple-50 border-purple-100';
      default: return 'text-amber-600 bg-amber-50 border-amber-100';
    }
  }

  return (
    <div className='bg-white rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300'>
      
      {/* HEADER: ORDER ID & DATE */}
      <div className='p-6 bg-gray-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100'>
        <div className='flex items-center gap-4'>
          <div className='w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#8B0000] border border-gray-50'>
            <FaReceipt size={20} />
          </div>
          <div>
            <h2 className='text-lg font-black text-gray-800 tracking-tight'>Order #{data?._id?.slice(-6).toUpperCase()}</h2>
            <div className='flex items-center gap-3 mt-0.5 text-gray-400 font-bold text-[10px] uppercase tracking-widest'>
              <span className='flex items-center gap-1'><MdCalendarToday /> {formatDate(data?.createdAt)}</span>
              <span className='flex items-center gap-1'><MdPayment /> {data?.paymentMethod === "cod" ? "Cash" : (data?.payment ? "Online (Paid)" : "Pending")}</span>
            </div>
          </div>
        </div>
        <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(data?.shopOrders?.[0]?.status)}`}>
          {data?.shopOrders?.[0]?.status || 'Processing'}
        </div>
      </div>

      {/* SHOP SECTIONS */}
      <div className='p-6 space-y-6'>
        {data?.shopOrders?.map((shopOrder) => (
          <div key={shopOrder._id} className='space-y-4'>
            <div className='flex items-center justify-between'>
              <h3 className='font-black text-gray-700 flex items-center gap-2'>
                <FaBox className='text-gray-300' size={14}/> {shopOrder?.shop?.name}
              </h3>
              <p className='text-xs font-bold text-gray-400 italic'>₹{shopOrder?.subtotal}</p>
            </div>

            {/* HORIZONTAL ITEMS LIST */}
            <div className='flex space-x-4 overflow-x-auto pb-4 no-scrollbar'>
              {shopOrder?.shopOrderItems
                ?.filter(item => item?.item)
                .map((item) => (
                  <div key={item._id} className='flex-shrink-0 w-44 group'>
                    <div className='relative h-28 rounded-[1.5rem] overflow-hidden mb-2 shadow-sm'>
                      <img
                        src={item?.item?.image || "/placeholder.png"}
                        alt="food"
                        className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
                      />
                      <div className='absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-lg'>
                        x{item?.quantity}
                      </div>
                    </div>

                    <p className='text-xs font-bold text-gray-800 truncate'>{item?.item?.name}</p>
                    
                    {/* STAR RATING SYSTEM */}
                    {shopOrder?.status === "delivered" && (
                      <div className='flex space-x-1 mt-1.5'>
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            key={star}
                            className={`text-sm transition-colors ${
                              (selectedRating[item?.item?._id] || 0) >= star
                                ? 'text-yellow-400'
                                : 'text-gray-200 hover:text-yellow-200'
                            }`}
                            onClick={() => handleRating(item?.item?._id, star)}
                          >
                            <FaStar />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER: TOTAL & TRACKING */}
      <div className='px-6 py-5 bg-[#fffcfb] flex items-center justify-between border-t border-gray-50'>
        <div>
          <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest'>Total Paid</p>
          <p className='text-2xl font-black text-[#8B0000]'>₹{data?.totalAmount}</p>
        </div>

        <button
          className='flex items-center gap-2 bg-gray-900 hover:bg-[#8B0000] text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-gray-200 transition-all active:scale-95'
          onClick={() => navigate(`/track-order/${data?._id}`)}
        >
          Track Order <FaChevronRight size={12} />
        </button>
      </div>
    </div>
  )
}

export default UserOrderCard