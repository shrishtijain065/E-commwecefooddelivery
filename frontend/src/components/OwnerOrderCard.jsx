import axios from 'axios';
import React, { useState } from 'react';
import { MdPhone, MdLocationOn, MdPayment, MdAccessTime } from "react-icons/md";
import { FaUserCircle, FaBoxOpen, FaMotorcycle } from "react-icons/fa";
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { updateOrderStatus } from '../redux/userSlice';

function OwnerOrderCard({ data }) {
  const [availableBoys, setAvailableBoys] = useState([]);
  const dispatch = useDispatch();

  const handleUpdateStatus = async (orderId, shopId, status) => {
    if (!status) return;
    try {
      const result = await axios.post(
        `${serverUrl}/api/order/update-status/${orderId}/${shopId}`,
        { status },
        { withCredentials: true }
      );
      dispatch(updateOrderStatus({ orderId, shopId, status }));
      setAvailableBoys(result.data?.availableBoys || []);
    } catch (error) {
      console.log(error);
    }
  };

  // Status color logic
  const getStatusStyle = (status) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'preparing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'out of delivery': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className='bg-white rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300'>
      
      {/* HEADER: USER & PAYMENT */}
      <div className='p-6 bg-gradient-to-r from-gray-50 to-white flex flex-col md:flex-row justify-between gap-4 border-b border-gray-100'>
        <div className='flex items-center gap-4'>
          <div className='w-12 h-12 rounded-2xl bg-[#8B0000]/10 flex items-center justify-center text-[#8B0000]'>
            <FaUserCircle size={28} />
          </div>
          <div>
            <h2 className='text-lg font-black text-gray-800 leading-tight'>
              {data?.user?.fullName || "Guest User"}
            </h2>
            <div className='flex items-center gap-3 mt-1'>
              <p className='flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-[#ff4d2d] transition-colors cursor-pointer'>
                <MdPhone size={14} /> {data?.user?.mobile}
              </p>
              <span className='text-gray-200'>|</span>
              <p className='flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400'>
                <MdPayment size={14} /> {data?.paymentMethod} ({data?.payment ? "PAID" : "COD"})
              </p>
            </div>
          </div>
        </div>

        <div className='flex flex-col items-end'>
          <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(data?.shopOrders?.status)}`}>
            {data?.shopOrders?.status}
          </div>
          <p className='text-[10px] text-gray-400 font-bold mt-2 flex items-center gap-1 uppercase'>
            <MdAccessTime /> Just Now
          </p>
        </div>
      </div>

      {/* BODY: ADDRESS & ITEMS */}
      <div className='p-6 space-y-6'>
        
        {/* Delivery Address */}
        <div className='flex items-start gap-3 bg-gray-50 p-4 rounded-2xl'>
          <MdLocationOn className='text-[#ff4d2d] shrink-0' size={20} />
          <div className='flex flex-col'>
            <p className='text-sm font-medium text-gray-700 leading-relaxed'>{data?.deliveryAddress?.text}</p>
            <p className='text-[10px] font-bold text-gray-300 mt-1 uppercase tracking-tighter'>
              Coord: {data?.deliveryAddress?.latitude?.toFixed(4)}, {data?.deliveryAddress?.longitude?.toFixed(4)}
            </p>
          </div>
        </div>

        {/* Horizontal Items List */}
        <div className='space-y-3'>
          <p className='text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2'>
            <FaBoxOpen /> Order Items
          </p>
          <div className='flex gap-4 overflow-x-auto pb-4 scrollbar-hide'>
            {data?.shopOrders?.shopOrderItems
              ?.filter(i => i?.item)
              ?.map((item, index) => (
                <div key={index} className='flex-shrink-0 w-48 group cursor-pointer'>
                  <div className='relative h-28 rounded-2xl overflow-hidden mb-2 shadow-sm'>
                    <img
                      src={item?.item?.image || "/no-image.png"}
                      alt=""
                      className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
                    />
                    <div className='absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-lg'>
                      x{item?.quantity}
                    </div>
                  </div>
                  <p className='text-sm font-bold text-gray-800 truncate'>{item?.item?.name}</p>
                  <p className='text-xs font-bold text-[#ff4d2d]'>₹{item?.price}</p>
                </div>
              ))}
          </div>
        </div>

        {/* DELIVERY BOY TRACKING SECTION */}
        {data?.shopOrders?.status === "out of delivery" && (
          <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 animate-in fade-in slide-in-from-bottom-2">
            <h3 className='flex items-center gap-2 text-xs font-black text-purple-700 uppercase tracking-widest mb-3'>
              <FaMotorcycle size={16} /> Delivery Management
            </h3>
            
            <div className='space-y-2'>
              {data?.shopOrders?.assignedDeliveryBoy ? (
                <div className='flex items-center justify-between bg-white p-3 rounded-xl shadow-sm'>
                   <div className='text-sm font-bold text-gray-700'>{data.shopOrders.assignedDeliveryBoy.fullName}</div>
                   <div className='text-xs font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full'>{data.shopOrders.assignedDeliveryBoy.mobile}</div>
                </div>
              ) : (
                <div className='space-y-2'>
                   {availableBoys?.length > 0 ? availableBoys.map((b, i) => (
                      <div key={i} className='flex items-center justify-between bg-white p-3 rounded-xl border border-dashed border-purple-200'>
                        <span className='text-sm font-bold text-gray-600'>{b?.fullName}</span>
                        <span className='text-xs font-bold text-purple-500'>{b?.mobile}</span>
                      </div>
                   )) : (
                    <div className='flex items-center gap-2 text-xs font-bold text-purple-400 italic'>
                       <div className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                       Searching for nearby riders...
                    </div>
                   )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER: TOTAL & ACTIONS */}
      <div className='px-6 py-5 bg-gray-50 flex items-center justify-between'>
        <div>
          <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest'>Amount to Collect</p>
          <p className='text-2xl font-black text-[#8B0000]'>₹{data?.shopOrders?.subtotal || 0}</p>
        </div>

        <div className='flex items-center gap-3'>
          <select
            className='appearance-none bg-white border border-gray-200 px-6 py-3 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#ff4d2d] shadow-sm cursor-pointer'
            onChange={(e) =>
              handleUpdateStatus(
                data?._id,
                data?.shopOrders?.shop?._id,
                e.target.value
              )
            }
            defaultValue={data?.shopOrders?.status}
          >
            <option value="pending">Pending</option>
            <option value="preparing">Preparing</option>
            <option value="out of delivery">Dispatch Order</option>
            <option value="delivered">Completed</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default OwnerOrderCard;