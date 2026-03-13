import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { serverUrl } from '../App'
import { useNavigate, useParams } from 'react-router-dom'
import { FaStore, FaLocationDot, FaUtensils, FaArrowLeft, FaStar, FaClock } from "react-icons/fa6";
import FoodCard from '../components/FoodCard';
import { ClipLoader } from 'react-spinners';

function Shop() {
    const { shopId } = useParams()
    const [items, setItems] = useState([])
    const [shop, setShop] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const handleShop = async () => {
        try {
            const result = await axios.get(`${serverUrl}/api/item/get-by-shop/${shopId}`, { withCredentials: true })
            setShop(result.data.shop)
            setItems(result.data.items)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        handleShop()
    }, [shopId])

    if (loading) return (
        <div className='min-h-screen flex items-center justify-center bg-white'>
            <ClipLoader size={40} color="#ff4d2d" />
        </div>
    )

    return (
        <div className='min-h-screen bg-[#fffcfb]'>
            {/* Elegant Back Button */}
            <button 
                className='fixed top-6 left-6 z-[100] flex items-center justify-center w-12 h-12 bg-white shadow-2xl rounded-full text-gray-800 hover:bg-[#ff4d2d] hover:text-white transition-all active:scale-90 border border-gray-50' 
                onClick={() => navigate("/")}
            >
                <FaArrowLeft size={20} />
            </button>

            {/* HERO SECTION */}
            {shop && (
                <div className='relative w-full h-[40vh] md:h-[50vh] overflow-hidden'>
                    <img src={shop.image} alt={shop.name} className='w-full h-full object-cover scale-105' />
                    <div className='absolute inset-0 bg-gradient-to-t from-[#000000cc] via-[#00000040] to-transparent' />
                    
                    {/* Floating Shop Info Card */}
                    <div className='absolute bottom-0 left-0 w-full p-6 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6'>
                        <div className='z-10'>
                            <div className='flex items-center gap-2 mb-3'>
                                <span className='bg-[#ff4d2d] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-orange-500/20'>Premium Kitchen</span>
                                <div className='flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-black uppercase tracking-widest'>
                                    <FaStar className='text-yellow-400' /> 4.8 Rating
                                </div>
                            </div>
                            <h1 className='text-4xl md:text-6xl font-black text-white tracking-tighter italic drop-shadow-2xl'>
                                {shop.name}
                            </h1>
                            <div className='flex items-center gap-2 mt-4 text-white/80'>
                                <div className='w-8 h-8 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center'>
                                    <FaLocationDot size={14} className='text-[#ff4d2d]' />
                                </div>
                                <p className='text-sm md:text-base font-bold uppercase tracking-tight'>{shop.address}</p>
                            </div>
                        </div>

                        {/* Order Stats Quick View */}
                        <div className='hidden lg:flex gap-4 z-10'>
                            <div className='bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-3xl text-center min-w-[120px]'>
                                <p className='text-[10px] font-black text-white/50 uppercase mb-1'>Delivery</p>
                                <p className='text-white font-black'>30-40 min</p>
                            </div>
                            <div className='bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-3xl text-center min-w-[120px]'>
                                <p className='text-[10px] font-black text-white/50 uppercase mb-1'>Cost</p>
                                <p className='text-white font-black'>₹200 for two</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* MENU SECTION */}
            <div className='max-w-7xl mx-auto px-6 py-12'>
                {/* Section Header */}
                <div className='flex flex-col items-center mb-16'>
                    <div className='flex items-center gap-4 mb-2'>
                        <div className='h-[2px] w-12 bg-gray-200' />
                        <FaUtensils className='text-[#ff4d2d] text-2xl' />
                        <div className='h-[2px] w-12 bg-gray-200' />
                    </div>
                    <h2 className='text-4xl font-black text-gray-900 tracking-tighter uppercase italic'>Curated Menu</h2>
                    <p className='text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mt-2'>Experience the authentic taste</p>
                </div>

                {items.length > 0 ? (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12'>
                        {items.map((item, index) => (
                            <div key={item._id || index} className='animate-in fade-in slide-in-from-bottom-6' style={{ animationDelay: `${index * 50}ms` }}>
                                <FoodCard data={item} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className='flex flex-col items-center justify-center py-24 opacity-30'>
                        <div className='w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4'>
                            <FaClock size={40} className='text-gray-400' />
                        </div>
                        <h3 className='text-xl font-black uppercase tracking-widest text-gray-800'>Kitchen is Closed</h3>
                        <p className='text-xs font-bold uppercase tracking-tighter mt-1'>No items currently listed in the menu</p>
                    </div>
                )}
            </div>

            {/* Footer Brand Line */}
            <div className='py-20 flex flex-col items-center opacity-10 select-none'>
                <h4 className='text-8xl font-black italic tracking-tighter text-gray-900'>{shop?.name}</h4>
                <div className='h-[1px] w-full max-w-lg bg-gray-900 mt-4' />
            </div>
        </div>
    )
}

export default Shop