import React, { useEffect, useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoSearchOutline, IoLocationSharp, IoWalletOutline } from "react-icons/io5";
import { TbCurrentLocation } from "react-icons/tb";
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import { useDispatch, useSelector } from 'react-redux';
import "leaflet/dist/leaflet.css"
import { setAddress, setLocation } from '../redux/mapSlice';
import { MdDeliveryDining, MdOutlineVerifiedUser } from "react-icons/md";
import { FaCreditCard, FaShieldAlt } from "react-icons/fa";
import axios from 'axios';
import { FaMobileScreenButton } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';
import { addMyOrder } from '../redux/userSlice';

function RecenterMap({ location }) {
    if (location.lat && location.lon) {
        const map = useMap()
        map.setView([location.lat, location.lon], 16, { animate: true })
    }
    return null
}

function CheckOut() {
    const { location, address } = useSelector(state => state.map)
    const { cartItems, totalAmount, userData } = useSelector(state => state.user)
    const [addressInput, setAddressInput] = useState("")
    const [paymentMethod, setPaymentMethod] = useState("cod")
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const apiKey = import.meta.env.VITE_GEOAPIKEY
    const deliveryFee = totalAmount > 500 ? 0 : 40
    const platformFee = 5
    const finalTotal = totalAmount + deliveryFee + platformFee

    // Handlers (Backend Logic Intact)
    const onDragEnd = (e) => {
        const { lat, lng } = e.target._latlng
        dispatch(setLocation({ lat, lon: lng }))
        getAddressByLatLng(lat, lng)
    }

    const getCurrentLocation = () => {
        const latitude = userData.location.coordinates[1]
        const longitude = userData.location.coordinates[0]
        dispatch(setLocation({ lat: latitude, lon: longitude }))
        getAddressByLatLng(latitude, longitude)
    }

    const getAddressByLatLng = async (lat, lng) => {
        try {
            const result = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lng}&format=json&apiKey=${apiKey}`)
            dispatch(setAddress(result?.data?.results[0].address_line2))
        } catch (error) { console.log(error) }
    }

    const getLatLngByAddress = async () => {
        try {
            const result = await axios.get(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(addressInput)}&apiKey=${apiKey}`)
            const { lat, lon } = result.data.features[0].properties
            dispatch(setLocation({ lat, lon }))
        } catch (error) { console.log(error) }
    }

    const handlePlaceOrder = async () => {
        try {
            const result = await axios.post(`${serverUrl}/api/order/place-order`, {
                paymentMethod,
                deliveryAddress: { text: addressInput, latitude: location.lat, longitude: location.lon },
                totalAmount: finalTotal,
                cartItems
            }, { withCredentials: true })

            if (paymentMethod === "cod") {
                dispatch(addMyOrder(result.data))
                navigate("/order-placed")
            } else {
                openRazorpayWindow(result.data.orderId, result.data.razorOrder)
            }
        } catch (error) { console.log(error) }
    }

    const openRazorpayWindow = (orderId, razorOrder) => {
        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount: razorOrder.amount,
            currency: 'INR',
            name: "Vingo Elite",
            description: "Premium Food Delivery",
            order_id: razorOrder.id,
            handler: async function (response) {
                try {
                    const result = await axios.post(`${serverUrl}/api/order/verify-payment`, {
                        razorpay_payment_id: response.razorpay_payment_id,
                        orderId
                    }, { withCredentials: true })
                    dispatch(addMyOrder(result.data))
                    navigate("/order-placed")
                } catch (error) { console.log(error) }
            }
        }
        const rzp = new window.Razorpay(options); rzp.open()
    }

    useEffect(() => { setAddressInput(address) }, [address])

    return (
        <div className='min-h-screen bg-[#fffcfb] pb-20'>
            {/* Header */}
            <div className='bg-white/80 backdrop-blur-md sticky top-0 z-[1000] border-b border-gray-100 p-5'>
                <div className='max-w-7xl mx-auto flex items-center gap-4'>
                    <button onClick={() => navigate("/")} className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
                        <IoIosArrowRoundBack size={35} className='text-gray-800' />
                    </button>
                    <h1 className='text-2xl font-black tracking-tight text-gray-800'>Checkout</h1>
                </div>
            </div>

            <div className='max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8'>
                
                {/* LEFT: SETTINGS */}
                <div className='lg:col-span-2 space-y-8'>
                    
                    {/* 1. Address Section */}
                    <div className='bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100'>
                        <div className='flex items-center gap-3 mb-6'>
                            <div className='w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-[#ff4d2d]'>
                                <IoLocationSharp size={22} />
                            </div>
                            <h2 className='text-xl font-black text-gray-800'>Delivery Address</h2>
                        </div>
                        
                        <div className='flex flex-col md:flex-row gap-3 mb-6'>
                            <div className='flex-1 relative'>
                                <input 
                                    type="text" 
                                    className='w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none'
                                    placeholder='Search for area, street name..' 
                                    value={addressInput} 
                                    onChange={(e) => setAddressInput(e.target.value)} 
                                />
                                <button onClick={getLatLngByAddress} className='absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-[#ff4d2d]'>
                                    <IoSearchOutline size={20} />
                                </button>
                            </div>
                            <button onClick={getCurrentLocation} className='bg-black text-white px-6 py-4 rounded-2xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition-all'>
                                <TbCurrentLocation size={18} /> Use Current
                            </button>
                        </div>

                        <div className='rounded-[2rem] overflow-hidden border-4 border-gray-50 h-72 shadow-inner'>
                            <MapContainer className="w-full h-full" center={[location?.lat, location?.lon]} zoom={16} zoomControl={false}>
                                <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
                                <RecenterMap location={location} />
                                <Marker position={[location?.lat, location?.lon]} draggable eventHandlers={{ dragend: onDragEnd }} />
                            </MapContainer>
                        </div>
                    </div>

                    {/* 2. Payment Section */}
                    <div className='bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100'>
                        <div className='flex items-center gap-3 mb-8'>
                            <div className='w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600'>
                                <IoWalletOutline size={22} />
                            </div>
                            <h2 className='text-xl font-black text-gray-800'>Payment Method</h2>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <button 
                                onClick={() => setPaymentMethod("cod")}
                                className={`group flex items-center gap-4 p-6 rounded-3xl border-2 transition-all ${paymentMethod === "cod" ? "border-[#ff4d2d] bg-orange-50/50" : "border-gray-50 bg-gray-50/50 hover:border-gray-200"}`}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${paymentMethod === "cod" ? "bg-[#ff4d2d] text-white" : "bg-white text-gray-400"}`}>
                                    <MdDeliveryDining size={24} />
                                </div>
                                <div className='text-left'>
                                    <p className='font-black text-gray-800 text-sm'>Cash on Delivery</p>
                                    <p className='text-[10px] font-bold text-gray-400 uppercase tracking-tighter'>Pay at your doorstep</p>
                                </div>
                            </button>

                            <button 
                                onClick={() => setPaymentMethod("online")}
                                className={`group flex items-center gap-4 p-6 rounded-3xl border-2 transition-all ${paymentMethod === "online" ? "border-[#ff4d2d] bg-orange-50/50" : "border-gray-50 bg-gray-50/50 hover:border-gray-200"}`}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${paymentMethod === "online" ? "bg-[#ff4d2d] text-white" : "bg-white text-gray-400"}`}>
                                    <FaCreditCard size={20} />
                                </div>
                                <div className='text-left'>
                                    <p className='font-black text-gray-800 text-sm'>Online Payment</p>
                                    <p className='text-[10px] font-bold text-gray-400 uppercase tracking-tighter'>Cards, UPI, Netbanking</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* RIGHT: ORDER SUMMARY STICKY */}
                <div className='lg:col-span-1'>
                    <div className='bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 sticky top-28'>
                        <h2 className='text-xl font-black text-gray-800 mb-6'>Order Summary</h2>
                        
                        <div className='space-y-4 max-h-[200px] overflow-y-auto mb-6 pr-2 custom-scrollbar'>
                            {cartItems.map((item, index) => (
                                <div key={index} className='flex justify-between items-center'>
                                    <div className='flex flex-col'>
                                        <span className='text-sm font-black text-gray-700 truncate w-40'>{item.name}</span>
                                        <span className='text-[10px] font-bold text-gray-400'>Qty: {item.quantity}</span>
                                    </div>
                                    <span className='text-sm font-bold text-gray-800'>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                        <div className='space-y-3 border-t border-dashed border-gray-100 pt-6 mb-8'>
                            <div className='flex justify-between text-sm font-bold text-gray-500'>
                                <span>Item Total</span>
                                <span>₹{totalAmount}</span>
                            </div>
                            <div className='flex justify-between text-sm font-bold text-gray-500'>
                                <span>Delivery Fee</span>
                                <span className={deliveryFee === 0 ? 'text-green-500' : ''}>
                                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                                </span>
                            </div>
                            <div className='flex justify-between text-sm font-bold text-gray-500'>
                                <span>Platform Fee</span>
                                <span>₹{platformFee}</span>
                            </div>
                            <div className='flex justify-between items-center pt-2 mt-2'>
                                <span className='text-lg font-black text-gray-800'>To Pay</span>
                                <span className='text-2xl font-black text-[#ff4d2d] tracking-tighter'>₹{finalTotal}</span>
                            </div>
                        </div>

                        <button 
                            onClick={handlePlaceOrder}
                            className='w-full bg-gray-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-95 mb-4'
                        >
                            {paymentMethod === "cod" ? "Place Order" : "Secure Payment"}
                        </button>

                        <div className='flex items-center justify-center gap-2 text-green-600 bg-green-50 py-3 rounded-xl'>
                            <FaShieldAlt size={14} />
                            <span className='text-[10px] font-black uppercase tracking-widest'>100% Secure Checkout</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CheckOut