import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { MdOutlineHistoryEdu, MdOutlineNotificationsActive } from "react-icons/md";
import UserOrderCard from '../components/UserOrderCard';
import OwnerOrderCard from '../components/OwnerOrderCard';
import { setMyOrders, updateRealtimeOrderStatus } from '../redux/userSlice';

function MyOrders() {
    const { userData, myOrders, socket } = useSelector(state => state.user)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        socket?.on('newOrder', (data) => {
            if (data.shopOrders?.owner._id === userData._id) {
                dispatch(setMyOrders([data, ...myOrders]))
            }
        })

        socket?.on('update-status', ({ orderId, shopId, status, userId }) => {
            if (userId === userData._id) {
                dispatch(updateRealtimeOrderStatus({ orderId, shopId, status }))
            }
        })

        return () => {
            socket?.off('newOrder')
            socket?.off('update-status')
        }
    }, [socket, myOrders, userData._id, dispatch])

    return (
        <div className="w-full min-h-screen bg-[#fffcfb] pb-20">
            {/* Elite Header */}
            <div className='bg-white/80 backdrop-blur-lg sticky top-0 z-[100] border-b border-gray-100'>
                <div className='max-w-[800px] mx-auto flex items-center justify-between p-5'>
                    <div className='flex items-center gap-4'>
                        <button 
                            onClick={() => navigate("/")}
                            className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all active:scale-90 text-gray-800'
                        >
                            <IoIosArrowRoundBack size={32} />
                        </button>
                        <div>
                            <h1 className='text-xl font-black text-gray-900 tracking-tight'>
                                {userData.role === "owner" ? "Store Orders" : "My Orders"}
                            </h1>
                            <p className='text-[10px] font-black text-[#ff4d2d] uppercase tracking-[0.2em]'>
                                Real-time Updates Active
                            </p>
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className='flex items-center gap-2 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100'>
                        <div className='w-1.5 h-1.5 bg-[#ff4d2d] rounded-full animate-pulse' />
                        <span className='text-[10px] font-black text-[#ff4d2d] uppercase tracking-widest'>Live</span>
                    </div>
                </div>
            </div>

            <div className='max-w-[800px] mx-auto p-4 md:p-6'>
                {/* Empty State */}
                {(!myOrders || myOrders.length === 0) && (
                    <div className='flex flex-col items-center justify-center py-20 text-center opacity-40'>
                        <div className='w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4'>
                            <MdOutlineHistoryEdu size={40} className='text-gray-400' />
                        </div>
                        <h2 className='text-lg font-black text-gray-800 uppercase tracking-widest'>No Orders Yet</h2>
                        <p className='text-sm font-bold text-gray-400 mt-1 uppercase tracking-tighter'>Your activity history will appear here</p>
                    </div>
                )}

                {/* Orders List */}
                <div className='space-y-4 md:space-y-6'>
                    {myOrders?.map((order, index) => (
                        <div 
                            key={order._id || index} 
                            className='group transition-all duration-500 animate-in fade-in slide-in-from-bottom-4'
                        >
                            {userData.role === "user" ? (
                                <UserOrderCard data={order} />
                            ) : userData.role === "owner" ? (
                                <div className='relative'>
                                    {/* New Order Marker for Owner */}
                                    {index === 0 && (
                                        <div className='absolute -left-2 top-0 bottom-0 w-1 bg-[#ff4d2d] rounded-full shadow-[0_0_15px_rgba(255,77,45,0.4)]' />
                                    )}
                                    <OwnerOrderCard data={order} />
                                </div>
                            ) : null}
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Tip */}
            {myOrders?.length > 0 && (
                <div className='max-w-[800px] mx-auto mt-10 px-6'>
                    <div className='bg-gray-900 rounded-[2rem] p-6 flex items-center gap-4 shadow-2xl shadow-black/20'>
                        <div className='w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#ff4d2d]'>
                            <MdOutlineNotificationsActive size={24} />
                        </div>
                        <div>
                            <p className='text-white text-xs font-black uppercase tracking-widest'>Push Notifications</p>
                            <p className='text-gray-400 text-[10px] font-bold uppercase tracking-tighter leading-tight'>
                                Keep this page open for instant status updates on your screen.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default MyOrders