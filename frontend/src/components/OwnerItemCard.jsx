import axios from 'axios';
import React from 'react';
import { FaPen, FaTrashAlt, FaStar, FaLeaf, FaDotCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setMyShopData } from '../redux/ownerSlice';

function OwnerItemCard({ data }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (!data) return null;

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this delicious item?")) {
      try {
        const result = await axios.get(
          `${serverUrl}/api/item/delete/${data._id}`,
          { withCredentials: true }
        );
        dispatch(setMyShopData(result.data));
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <div className='group relative bg-white rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(139,0,0,0.1)] transition-all duration-500 overflow-hidden w-full border border-gray-50 flex flex-col sm:flex-row h-auto sm:h-56'>
      
      {/* Best Seller Badge (More Minimal) */}
      <div className='absolute top-4 left-4 z-20 bg-gradient-to-r from-yellow-400 to-orange-500 text-[10px] font-black px-3 py-1 text-white rounded-full shadow-lg flex items-center gap-1'>
        <FaStar size={10} /> BEST SELLER
      </div>

      {/* Image Section */}
      <div className='relative w-full sm:w-1/3 h-52 sm:h-full overflow-hidden'>
        <img
          src={data.image || "/placeholder.jpg"}
          alt={data.name}
          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
        />
        {/* Overlay for better text contrast on mobile */}
        <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent' />
        
        {/* Food Type Indicator (Veg/Non-Veg) */}
        <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-md p-1.5 rounded-lg shadow-sm'>
          <FaDotCircle className={data.foodType === "veg" ? "text-green-500" : "text-red-600"} size={16} />
        </div>
      </div>

      {/* Content Section */}
      <div className='p-6 flex-1 flex flex-col justify-between'>
        <div>
          <div className='flex justify-between items-start'>
            <div>
              <h2 className='text-2xl font-black text-gray-800 tracking-tight group-hover:text-[#8B0000] transition-colors'>
                {data.name}
              </h2>
              <p className='text-xs font-bold text-gray-400 uppercase tracking-widest mt-1'>
                {data.category}
              </p>
            </div>
            <div className='flex flex-col items-end'>
              <span className='text-2xl font-black text-[#8B0000]'>
                ₹{data.price}
              </span>
              <div className='flex items-center gap-1 text-yellow-500 font-bold text-sm'>
                <FaStar size={12} /> 4.3
              </div>
            </div>
          </div>

          <p className='text-sm text-gray-500 mt-3 line-clamp-1 italic'>
            "{data.description || "The perfect blend of spices and fresh ingredients."}"
          </p>
        </div>

        {/* Action Bar */}
        <div className='flex items-center justify-between mt-6 pt-4 border-t border-gray-50'>
          <div className='flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-green-500 animate-pulse'></span>
            <span className='text-[10px] font-bold text-gray-400 uppercase tracking-tighter'>Live on Menu</span>
          </div>

          <div className='flex gap-3'>
            <button
              onClick={() => navigate(`/edit-item/${data._id}`)}
              className='p-3 bg-gray-50 text-gray-600 rounded-2xl hover:bg-[#8B0000] hover:text-white transition-all duration-300 shadow-sm active:scale-90'
              title="Edit Item"
            >
              <FaPen size={14} />
            </button>

            <button
              onClick={handleDelete}
              className='p-3 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm active:scale-90'
              title="Delete Item"
            >
              <FaTrashAlt size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerItemCard;