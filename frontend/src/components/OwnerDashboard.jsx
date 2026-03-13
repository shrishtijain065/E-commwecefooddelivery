import React from 'react';
import Nav from './Nav'; // Make sure the path is correct
import { useSelector } from 'react-redux';
import { FaUtensils, FaPen, FaStore, FaMapMarkerAlt, FaPlus } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import OwnerItemCard from './ownerItemCard';

function OwnerDashboard() {
  const { myShopData } = useSelector(state => state.owner);
  const navigate = useNavigate();

  return (
    <div className='w-full min-h-screen bg-[#fffcfb] flex flex-col items-center pb-20'>
      <Nav />
      
      {/* Push content down for fixed Nav */}
      <div className="h-[90px]"></div>

      {!myShopData ? (
        /* Empty State: Create Shop */
        <div className='flex-1 flex justify-center items-center p-6 w-full'>
          <div className='w-full max-w-lg bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-[30px] p-10 border border-gray-50 flex flex-col items-center text-center'>
            <div className='w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6'>
                <FaStore className='text-[#8B0000] text-4xl' />
            </div>
            <h2 className='text-3xl font-black text-gray-800 mb-3 tracking-tight'>Start Your Journey</h2>
            <p className='text-gray-500 mb-8 leading-relaxed'>
              Your delicious food deserves a stage. Register your restaurant and start reaching customers in minutes.
            </p>
            <button 
              className='bg-[#8B0000] hover:bg-[#ff4d2d] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-red-900/20 transition-all active:scale-95 flex items-center gap-2'
              onClick={() => navigate("/create-edit-shop")}
            >
              <FaPlus /> Create Your Shop
            </button>
          </div>
        </div>
      ) : (
        /* Active State: Dashboard */
        <div className='w-full max-w-5xl flex flex-col gap-8 px-4 sm:px-8 mt-6'>
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[#8B0000] font-bold uppercase tracking-widest text-xs mb-1">Partner Dashboard</p>
              <h1 className='text-3xl sm:text-4xl font-black text-gray-900 flex items-center gap-3'>
                Welcome, <span className="text-[#ff4d2d]">{myShopData.name}</span>
              </h1>
            </div>
            <button 
              onClick={() => navigate("/add-item")}
              className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#8B0000] transition-all flex items-center gap-2 w-fit shadow-xl"
            >
              <FaPlus /> Add New Dish
            </button>
          </div>

          {/* Restaurant Banner Card */}
          <div className='bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] rounded-[2rem] overflow-hidden border border-gray-100 transition-all hover:shadow-2xl flex flex-col md:flex-row h-auto md:h-72 group'>
            <div className="w-full md:w-2/5 relative overflow-hidden">
                <img 
                  src={myShopData.image} 
                  alt={myShopData.name} 
                  className='w-full h-56 md:h-full object-cover group-hover:scale-105 transition-transform duration-700'
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
            </div>

            <div className='p-8 flex-1 relative flex flex-col justify-center'>
              <div 
                className='absolute top-6 right-6 bg-white border border-gray-100 text-[#8B0000] p-3 rounded-2xl shadow-sm hover:bg-[#8B0000] hover:text-white transition-all cursor-pointer' 
                onClick={() => navigate("/create-edit-shop")}
              >
                <FaPen size={18}/>
              </div>

              <div className="flex items-center gap-2 text-[#ff4d2d] mb-2">
                 <FaUtensils size={14}/>
                 <span className="text-xs font-bold uppercase tracking-widest">Active Storefront</span>
              </div>
              
              <h2 className='text-3xl font-black text-gray-800 mb-2'>{myShopData.name}</h2>
              
              <div className="flex items-center gap-2 text-gray-500 font-medium mb-1">
                <FaMapMarkerAlt className="text-gray-400" />
                <span>{myShopData.city}, {myShopData.state}</span>
              </div>
              <p className='text-gray-400 text-sm italic'>{myShopData.address}</p>
              
              <div className="mt-6 flex gap-4">
                <div className="bg-gray-50 px-4 py-2 rounded-lg">
                    <span className="block text-xs text-gray-400 font-bold uppercase">Items</span>
                    <span className="text-lg font-black text-gray-800">{myShopData.items.length}</span>
                </div>
                <div className="bg-gray-50 px-4 py-2 rounded-lg">
                    <span className="block text-xs text-gray-400 font-bold uppercase">Status</span>
                    <span className="text-lg font-black text-green-500 italic">Open</span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Section */}
          <div className="w-full">
            <h3 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
               Current Menu <div className="h-1 flex-1 bg-gray-100 rounded-full ml-2" />
            </h3>

            {myShopData.items.length === 0 ? (
              <div className='w-full bg-white rounded-3xl p-12 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center'>
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-300">
                    <FaUtensils size={30} />
                </div>
                <h2 className='text-xl font-bold text-gray-800 mb-2'>No Dishes Found</h2>
                <p className='text-gray-500 mb-6 max-w-xs'>Your menu is empty. Start adding delicious items to attract customers!</p>
                <button 
                  className='bg-[#ff4d2d]/10 text-[#ff4d2d] px-6 py-2 rounded-xl font-bold hover:bg-[#ff4d2d] hover:text-white transition-all'
                  onClick={() => navigate("/add-item")}
                >
                  Add Your First Dish
                </button>
              </div>
            ) : (
              /* Next Level Grid for Items */
              <div className='grid grid-cols-1 gap-6 pb-10'>
                {myShopData.items.map((item, index) => (
                  <OwnerItemCard data={item} key={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default OwnerDashboard;