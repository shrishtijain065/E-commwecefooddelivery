import React from 'react'
import { FaCircleCheck, FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineFastfood, MdMoped, MdReceiptLong } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function OrderPlaced() {
    const navigate = useNavigate()

    return (
        <div className='min-h-screen bg-[#fffcfb] flex flex-col justify-center items-center px-6 relative overflow-hidden'>
            
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-60" />
            <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-orange-50 rounded-full blur-3xl opacity-60" />

            {/* Success Animation Wrapper */}
            <div className='relative mb-8'>
                <div className='absolute inset-0 bg-green-200 rounded-full blur-2xl animate-pulse opacity-30' />
                <FaCircleCheck className='text-green-500 text-8xl relative z-10 animate-in zoom-in duration-500' />
            </div>

            {/* Main Content */}
            <div className='text-center max-w-sm z-10'>
                <h1 className='text-4xl font-black text-gray-900 tracking-tighter mb-4 italic'>
                    CHEF IS ON IT!
                </h1>
                <p className='text-gray-500 font-bold text-sm uppercase tracking-widest leading-relaxed mb-10'>
                    Your order has been successfully placed and sent to the kitchen.
                </p>

                {/* Status Timeline Preview */}
                <div className='bg-white rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-50 mb-10'>
                    <div className='flex justify-between items-center relative'>
                        {/* Connecting Line */}
                        <div className='absolute top-1/2 left-0 w-full h-[2px] bg-gray-100 -translate-y-1/2 z-0' />
                        
                        {/* Step 1 */}
                        <div className='relative z-10 bg-white p-2'>
                            <div className='w-12 h-12 bg-green-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-100'>
                                <MdReceiptLong size={24} />
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className='relative z-10 bg-white p-2'>
                            <div className='w-12 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center border border-gray-100'>
                                <MdOutlineFastfood size={24} />
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className='relative z-10 bg-white p-2'>
                            <div className='w-12 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center border border-gray-100'>
                                <MdMoped size={24} />
                            </div>
                        </div>
                    </div>
                    <div className='flex justify-between mt-3 px-1'>
                        <span className='text-[10px] font-black text-green-600 uppercase tracking-tighter'>Confirmed</span>
                        <span className='text-[10px] font-black text-gray-300 uppercase tracking-tighter'>Preparing</span>
                        <span className='text-[10px] font-black text-gray-300 uppercase tracking-tighter'>On Way</span>
                    </div>
                </div>

                {/* Actions */}
                <div className='space-y-4'>
                    <button 
                        className='w-full bg-[#ff4d2d] hover:bg-black text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-orange-100 transition-all duration-300 active:scale-95 flex items-center justify-center gap-3 group'
                        onClick={() => navigate("/my-orders")}
                    >
                        Track Order 
                        <FaArrowRightLong className='group-hover:translate-x-2 transition-transform' />
                    </button>
                    
                    <button 
                        className='w-full bg-transparent text-gray-400 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:text-gray-800 transition-colors'
                        onClick={() => navigate("/")}
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>

            {/* Bottom Brand Tag */}
            <div className='absolute bottom-10 flex items-center gap-2 opacity-20'>
                <div className='w-8 h-[1px] bg-gray-900' />
                <span className='text-[10px] font-black uppercase tracking-widest text-gray-900'>Your Premium Food Choice</span>
                <div className='w-8 h-[1px] bg-gray-900' />
            </div>
        </div>
    )
}

export default OrderPlaced