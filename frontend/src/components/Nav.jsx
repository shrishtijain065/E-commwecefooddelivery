import React, { useEffect, useState } from 'react';
import { FaLocationDot, FaPlus } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import { FiShoppingCart, FiLogOut, FiPackage } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from '../App';
import { setSearchItems, setUserData } from '../redux/userSlice';
import { TbReceipt2 } from "react-icons/tb";

function Nav() {
    const { userData, currentCity, cartItems } = useSelector(state => state.user);
    const { myShopData } = useSelector(state => state.owner);
    const [showInfo, setShowInfo] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [query, setQuery] = useState("");
    const [isScrolled, setIsScrolled] = useState(false);
    
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Scroll effect for navbar glassmorphism
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogOut = async () => {
        try {
            await axios.get(`${serverUrl}/api/auth/signout`, { withCredentials: true });
            dispatch(setUserData(null));
            navigate('/');
        } catch (error) {
            console.log(error);
        }
    };

    const handleSearchItems = async () => {
        try {
            const result = await axios.get(`${serverUrl}/api/item/search-items?query=${query}&city=${currentCity}`, { withCredentials: true });
            dispatch(setSearchItems(result.data));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (query) {
            handleSearchItems();
        } else {
            dispatch(setSearchItems(null));
        }
    }, [query]);

    return (
        <nav className={`w-full h-[80px] flex items-center justify-between px-6 md:px-12 fixed top-0 z-[9999] transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-lg' : 'bg-[#fff9f6]'}`}>
            
            {/* Logo Section */}
            <div className='flex items-center gap-2 cursor-pointer' onClick={() => navigate('/')}>
                <div className='w-10 h-10 bg-gradient-to-tr from-[#8B0000] to-[#ff4d2d] rounded-xl flex items-center justify-center shadow-lg rotate-3'>
                    <span className='text-white font-black text-xl'>Q</span>
                </div>
                <h1 className='text-2xl font-black tracking-tighter text-[#8B0000] hidden sm:block'>
                    Quick<span className='text-[#ff4d2d]'>Bite</span>
                </h1>
            </div>

            {/* Desktop Search Bar (Premium Look) */}
            {userData?.role === "user" && (
                <div className='hidden md:flex items-center bg-white border border-gray-100 shadow-sm rounded-2xl w-[40%] lg:w-[45%] h-[50px] px-4 group focus-within:ring-2 focus-within:ring-[#ff4d2d]/20 transition-all'>
                    <div className='flex items-center gap-2 border-r border-gray-200 pr-3 min-w-[120px] max-w-[150px]'>
                        <FaLocationDot className="text-[#8B0000]" />
                        <span className='text-sm font-medium text-gray-500 truncate'>{currentCity || "Location..."}</span>
                    </div>
                    <div className='flex items-center flex-1 gap-3 pl-3'>
                        <IoIosSearch size={20} className='text-gray-400 group-focus-within:text-[#ff4d2d]' />
                        <input 
                            type="text" 
                            placeholder='Search for sushi, pizza or burgers...' 
                            className='bg-transparent outline-none w-full text-sm text-gray-700 font-medium'
                            onChange={(e) => setQuery(e.target.value)} 
                            value={query}
                        />
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className='flex items-center gap-3 md:gap-6'>
                {/* Mobile Search Trigger */}
                {userData?.role === "user" && (
                    <button className='md:hidden p-2 text-gray-600 hover:text-[#ff4d2d]' onClick={() => setShowSearch(!showSearch)}>
                        {showSearch ? <RxCross2 size={24} /> : <IoIosSearch size={24} />}
                    </button>
                )}

                {/* Owner Controls */}
                {userData?.role === "owner" ? (
                    <div className='flex items-center gap-3'>
                        {myShopData && (
                            <button 
                                onClick={() => navigate("/add-item")}
                                className='flex items-center gap-2 bg-[#8B0000] text-white px-4 py-2 rounded-xl hover:bg-[#ff4d2d] transition-colors shadow-md shadow-red-900/20 active:scale-95'
                            >
                                <FaPlus /> <span className='hidden sm:inline font-medium text-sm'>Add Food</span>
                            </button>
                        )}
                        <button 
                            onClick={() => navigate("/my-orders")}
                            className='p-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all'
                        >
                            <TbReceipt2 size={22} />
                        </button>
                    </div>
                ) : (
                    /* User Controls */
                    <div className='flex items-center gap-4'>
                        {userData?.role === "user" && (
                            <div className='relative group cursor-pointer' onClick={() => navigate("/cart")}>
                                <div className='p-2.5 bg-white shadow-sm border border-gray-100 rounded-xl group-hover:bg-[#ff4d2d]/10 transition-colors'>
                                    <FiShoppingCart size={22} className='text-gray-700 group-hover:text-[#ff4d2d]' />
                                </div>
                                {cartItems?.length > 0 && (
                                    <span className='absolute -top-2 -right-2 bg-[#8B0000] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-bounce'>
                                        {cartItems.length}
                                    </span>
                                )}
                            </div>
                        )}
                        <button 
                            className='hidden md:flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#8B0000] transition-colors'
                            onClick={() => navigate("/my-orders")}
                        >
                            <FiPackage /> My Orders
                        </button>
                    </div>
                )}

                {/* User Profile Dropdown */}
                <div className='relative'>
                    <div 
                        className='w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B0000] to-[#ff4d2d] p-[2px] cursor-pointer hover:shadow-lg transition-all active:scale-90'
                        onClick={() => setShowInfo(!showInfo)}
                    >
                        <div className='w-full h-full bg-white rounded-[10px] flex items-center justify-center'>
                            <span className='text-[#8B0000] font-bold text-lg'>{userData?.fullName?.charAt(0)}</span>
                        </div>
                    </div>

                    {showInfo && (
                        <div className='absolute top-[60px] right-0 w-[220px] bg-white shadow-2xl rounded-2xl border border-gray-100 p-2 overflow-hidden animate-in fade-in zoom-in duration-200'>
                            <div className='px-4 py-3 border-b border-gray-50'>
                                <p className='text-xs text-gray-400 uppercase tracking-widest font-bold'>Account</p>
                                <p className='font-bold text-gray-800 truncate'>{userData?.fullName}</p>
                            </div>
                            <div className='p-1'>
                                <button onClick={() => navigate('/my-orders')} className='w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors md:hidden'>
                                    <TbReceipt2 size={18}/> My Orders
                                </button>
                                <button onClick={handleLogOut} className='w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-semibold'>
                                    <FiLogOut size={18}/> Log Out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile Search Overlay */}
            {showSearch && userData?.role === "user" && (
                <div className='absolute top-[80px] left-0 w-full bg-white p-4 shadow-xl md:hidden border-t border-gray-100 flex gap-2 animate-in slide-in-from-top'>
                    <div className='flex-1 flex items-center bg-gray-100 rounded-xl px-3 gap-2'>
                        <IoIosSearch className='text-gray-400' />
                        <input 
                            autoFocus
                            type="text" 
                            placeholder='Search food...' 
                            className='bg-transparent h-10 w-full outline-none text-sm'
                            onChange={(e) => setQuery(e.target.value)} 
                            value={query}
                        />
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Nav;