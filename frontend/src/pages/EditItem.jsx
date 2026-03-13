import React, { useEffect, useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { FaUtensils, FaCloudUploadAlt, FaLeaf, FaDrumstickBite, FaEdit } from "react-icons/fa";
import axios from 'axios';
import { serverUrl } from '../App';
import { setMyShopData } from '../redux/ownerSlice';
import { ClipLoader } from 'react-spinners';

function EditItem() {
    const { itemId } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [currentItem, setCurrentItem] = useState(null)
    const [loading, setLoading] = useState(false)
    const [fetchLoading, setFetchLoading] = useState(true)
    
    // Form States
    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [frontendImage, setFrontendImage] = useState("")
    const [backendImage, setBackendImage] = useState(null)
    const [category, setCategory] = useState("")
    const [foodType, setFoodType] = useState("")

    const categories = [
        "Snacks", "Main Course", "Desserts", "Pizza", "Burgers",
        "Sandwiches", "South Indian", "North Indian", "Chinese",
        "Fast Food", "Others"
    ]

    const handleImage = (e) => {
        const file = e.target.files[0]
        if (file) {
            setBackendImage(file)
            setFrontendImage(URL.createObjectURL(file))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const formData = new FormData()
            formData.append("name", name)
            formData.append("category", category)
            formData.append("foodType", foodType)
            formData.append("price", price)
            if (backendImage) {
                formData.append("image", backendImage)
            }
            const result = await axios.post(`${serverUrl}/api/item/edit-item/${itemId}`, formData, { withCredentials: true })
            dispatch(setMyShopData(result.data))
            navigate("/")
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    // Fetch Item Data
    useEffect(() => {
        const handleGetItemById = async () => {
            try {
                const result = await axios.get(`${serverUrl}/api/item/get-by-id/${itemId}`, { withCredentials: true })
                setCurrentItem(result.data)
            } catch (error) {
                console.log(error)
            } finally {
                setFetchLoading(false)
            }
        }
        handleGetItemById()
    }, [itemId])

    // Set Form Fields
    useEffect(() => {
        if (currentItem) {
            setName(currentItem.name || "")
            setPrice(currentItem.price || 0)
            setCategory(currentItem.category || "")
            setFoodType(currentItem.foodType || "veg")
            setFrontendImage(currentItem.image || "")
        }
    }, [currentItem])

    if (fetchLoading) return (
        <div className='min-h-screen flex items-center justify-center bg-white'>
            <ClipLoader size={40} color="#ff4d2d" />
        </div>
    )

    return (
        <div className="min-h-screen bg-[#fffcfb] flex items-center justify-center p-4 md:p-8">
            {/* Back Button */}
            <button 
                className="absolute top-6 left-6 w-12 h-12 bg-white shadow-md rounded-full flex items-center justify-center text-gray-700 hover:bg-[#8B0000] hover:text-white transition-all active:scale-90 z-50"
                onClick={() => navigate("/")}
            >
                <IoIosArrowRoundBack size={30} />
            </button>

            <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] overflow-hidden border border-gray-50">
                
                {/* Left Side: Live Branding Panel */}
                <div className="bg-[#111] p-10 flex flex-col justify-center items-center text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[#ff4d2d]/10 rounded-full blur-3xl" />
                    
                    <div className="relative z-10 text-center">
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mb-6 mx-auto border border-white/20">
                            <FaEdit size={30} className="text-[#ff4d2d]" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter mb-2 italic">Update Details</h1>
                        <p className="text-white/40 text-sm font-medium">Changing the flavor? Update your item details here.</p>
                    </div>

                    {/* Live Preview Card */}
                    <div className="mt-10 w-full max-w-[260px] bg-white rounded-3xl p-3 shadow-2xl transition-transform duration-500 hover:scale-105">
                         <div className="h-32 bg-gray-100 rounded-2xl overflow-hidden mb-3 relative">
                            {frontendImage ? (
                                <img src={frontendImage} className="w-full h-full object-cover" alt="preview" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-300"><FaUtensils size={30}/></div>
                            )}
                            <div className={`absolute top-2 right-2 w-3 h-3 rounded-full ${foodType === 'veg' ? 'bg-green-500' : 'bg-red-500'} border-2 border-white`}></div>
                         </div>
                         <div className="px-2">
                            <p className="text-gray-800 font-black text-sm truncate">{name || "Dish Name"}</p>
                            <div className="flex justify-between items-center mt-1">
                                <p className="text-[#8B0000] font-bold text-xs uppercase tracking-tighter">{category || "Category"}</p>
                                <p className="text-gray-900 font-black text-sm">₹{price || "0"}</p>
                            </div>
                         </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="p-8 md:p-12">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        {/* Image Update Area */}
                        <div className="group">
                           <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Update Image</label>
                           <label className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-100 rounded-[1.5rem] bg-gray-50 hover:bg-gray-100 hover:border-[#ff4d2d]/30 transition-all overflow-hidden relative">
                              {frontendImage ? (
                                <>
                                    <img src={frontendImage} className="absolute inset-0 w-full h-full object-cover opacity-20" alt="" />
                                    <div className="relative z-10 flex flex-col items-center">
                                        <FaCloudUploadAlt size={24} className="text-[#ff4d2d] mb-1"/>
                                        <span className="text-[10px] font-bold text-gray-600">Change Photo</span>
                                    </div>
                                </>
                              ) : (
                                  <>
                                    <FaCloudUploadAlt size={24} className="text-gray-400 mb-2"/>
                                    <span className="text-xs font-bold text-gray-500">Upload new image</span>
                                  </>
                              )}
                              <input type="file" className="hidden" accept="image/*" onChange={handleImage} />
                           </label>
                        </div>

                        {/* Input Fields */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Food Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Price (₹)</label>
                                    <input
                                        type="number"
                                        className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 outline-none"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Type</label>
                                    <div className="flex bg-gray-50 rounded-2xl p-1 gap-1">
                                        <button 
                                            type="button"
                                            onClick={() => setFoodType("veg")}
                                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black transition-all ${foodType === "veg" ? "bg-white text-green-600 shadow-sm" : "text-gray-400"}`}
                                        >
                                            <FaLeaf size={10}/> Veg
                                        </button>
                                        <button 
                                            type="button"
                                            onClick={() => setFoodType("non veg")}
                                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black transition-all ${foodType === "non veg" ? "bg-white text-red-600 shadow-sm" : "text-gray-400"}`}
                                        >
                                            <FaDrumstickBite size={10}/> Non
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Category</label>
                                <select 
                                    value={category} 
                                    onChange={(e) => setCategory(e.target.value)} 
                                    required
                                    className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 outline-none cursor-pointer"
                                >
                                    <option value="">Select Category</option>
                                    {categories.map((c, i) => (
                                        <option key={i} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button 
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-[#111] to-[#333] text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest shadow-xl hover:shadow-black/20 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center"
                        >
                            {loading ? <ClipLoader size={20} color="white" /> : "Update Item"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default EditItem