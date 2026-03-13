import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { serverUrl } from '../App'
import { IoIosArrowRoundBack } from "react-icons/io";
import { MdOutlineDeliveryDining, MdOutlineCall, MdOutlineLocationOn, MdCheckCircle } from "react-icons/md";
import DeliveryBoyTracking from '../components/DeliveryBoyTracking'
import { useSelector } from 'react-redux'
import { ClipLoader } from 'react-spinners'

function TrackOrderPage() {
    const { orderId } = useParams()
    const [currentOrder, setCurrentOrder] = useState(null)
    const [liveLocations, setLiveLocations] = useState({})
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const socket = useSelector(state => state.user.socket)

    const handleGetOrder = async () => {
        try {
            const result = await axios.get(
                `${serverUrl}/api/order/get-order-by-id/${orderId}`,
                { withCredentials: true }
            )
            setCurrentOrder(result.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (!socket) return

        const handleLocationUpdate = ({ deliveryBoyId, latitude, longitude }) => {
            setLiveLocations(prev => ({
                ...prev,
                [deliveryBoyId]: { lat: latitude, lon: longitude }
            }))
        }

        socket.on('updateDeliveryLocation', handleLocationUpdate)
        return () => socket.off('updateDeliveryLocation', handleLocationUpdate)
    }, [socket])

    useEffect(() => {
        handleGetOrder()
    }, [orderId])

    if (loading) return (
        <div className='min-h-screen flex items-center justify-center bg-[#fffcfb]'>
            <ClipLoader size={40} color="#ff4d2d" />
        </div>
    )

    return (
        <div className='min-h-screen bg-[#fffcfb] pb-10'>
            {/* Minimal Header */}
            <div className='sticky top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100 p-4'>
                <div className='max-w-4xl mx-auto flex items-center gap-4'>
                    <button 
                        onClick={() => navigate(-1)}
                        className='p-2 hover:bg-gray-100 rounded-full transition-all active:scale-90'
                    >
                        <IoIosArrowRoundBack size={32} className='text-gray-800' />
                    </button>
                    <div>
                        <h1 className='text-xl font-black text-gray-900 tracking-tighter'>Live Tracking</h1>
                        <p className='text-[10px] font-black text-[#ff4d2d] uppercase tracking-[0.2em]'>Order #{orderId.slice(-6)}</p>
                    </div>
                </div>
            </div>

            <div className='max-w-4xl mx-auto p-4 md:p-6 space-y-8'>
                
                {currentOrder?.shopOrders?.map((shopOrder, index) => (
                    <div key={index} className='bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-50 overflow-hidden'>
                        
                        {/* Map Section - Priority 1 */}
                        {shopOrder.assignedDeliveryBoy && shopOrder.status !== "delivered" ? (
                            <div className="h-[400px] w-full relative group">
                                <DeliveryBoyTracking
                                    data={{
                                        deliveryBoyLocation: liveLocations[shopOrder.assignedDeliveryBoy._id] || {
                                            lat: shopOrder.assignedDeliveryBoy.location.coordinates[1],
                                            lon: shopOrder.assignedDeliveryBoy.location.coordinates[0]
                                        },
                                        customerLocation: {
                                            lat: currentOrder.deliveryAddress.latitude,
                                            lon: currentOrder.deliveryAddress.longitude
                                        }
                                    }}
                                />
                                {/* Overlay Gradient for Map */}
                                <div className='absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white/80 to-transparent pointer-events-none' />
                            </div>
                        ) : (
                            <div className='h-[200px] bg-orange-50 flex flex-col items-center justify-center text-center p-6'>
                                {shopOrder.status === "delivered" ? (
                                    <>
                                        <MdCheckCircle size={50} className='text-green-500 mb-2' />
                                        <h3 className='text-xl font-black text-gray-800 uppercase tracking-tighter'>Order Delivered</h3>
                                        <p className='text-xs font-bold text-gray-400 uppercase tracking-widest'>Hope you enjoyed your meal!</p>
                                    </>
                                ) : (
                                    <>
                                        <div className='w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-sm mb-4 animate-bounce'>
                                            <MdOutlineDeliveryDining size={35} className='text-[#ff4d2d]' />
                                        </div>
                                        <h3 className='text-lg font-black text-gray-800 uppercase tracking-tighter'>Finding Delivery Partner</h3>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]'>Assigning the best rider for you</p>
                                    </>
                                )}
                            </div>
                        )}

                        {/* Order & Delivery Details */}
                        <div className='p-8'>
                            <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
                                <div className='flex-1'>
                                    <h2 className='text-2xl font-black text-gray-900 tracking-tighter mb-1 italic'>
                                        {shopOrder.shop.name}
                                    </h2>
                                    <p className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-4'>
                                        {shopOrder.shopOrderItems?.map(i => i.name).join(" • ")}
                                    </p>
                                    
                                    <div className='flex items-start gap-3 bg-gray-50 p-4 rounded-2xl'>
                                        <MdOutlineLocationOn className='text-[#ff4d2d] shrink-0' size={20} />
                                        <div>
                                            <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest'>Delivery Point</p>
                                            <p className='text-sm font-bold text-gray-700 leading-tight'>{currentOrder.deliveryAddress?.text}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Delivery Boy Contact Card */}
                                {shopOrder.assignedDeliveryBoy && shopOrder.status !== "delivered" && (
                                    <div className='bg-gray-900 text-white p-6 rounded-[2rem] md:w-72 shadow-xl shadow-black/10 transition-transform hover:scale-[1.02]'>
                                        <div className='flex items-center gap-4 mb-4'>
                                            <div className='w-12 h-12 bg-[#ff4d2d] rounded-2xl flex items-center justify-center font-black text-xl'>
                                                {shopOrder.assignedDeliveryBoy.fullName.charAt(0)}
                                            </div>
                                            <div>
                                                <p className='text-[10px] font-black text-white/50 uppercase tracking-widest'>Rider Assigned</p>
                                                <p className='font-black text-lg tracking-tight'>{shopOrder.assignedDeliveryBoy.fullName}</p>
                                            </div>
                                        </div>
                                        <a 
                                            href={`tel:${shopOrder.assignedDeliveryBoy.mobile}`}
                                            className='flex items-center justify-center gap-2 bg-white/10 hover:bg-[#ff4d2d] py-3 rounded-xl transition-all duration-300 group'
                                        >
                                            <MdOutlineCall className='group-hover:animate-bounce' />
                                            <span className='text-xs font-black uppercase tracking-widest'>Call Rider</span>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TrackOrderPage