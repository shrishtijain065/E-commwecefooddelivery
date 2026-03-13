import React, { useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaUtensils, FaCloudUploadAlt, FaLeaf, FaDrumstickBite } from "react-icons/fa";
import axios from 'axios';
import { serverUrl } from '../App';
import { setMyShopData } from '../redux/ownerSlice';
import { ClipLoader } from 'react-spinners';

function AddItem() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { myShopData } = useSelector(state => state.owner)

  const [loading, setLoading] = useState(false)
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [frontendImage, setFrontendImage] = useState(null)
  const [backendImage, setBackendImage] = useState(null)
  const [category, setCategory] = useState("")
  const [foodType, setFoodType] = useState("veg")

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
      formData.append("price", Number(price))
      if (backendImage) {
        formData.append("image", backendImage)
      }

      const result = await axios.post(
        `${serverUrl}/api/item/add-item`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" }
        }
      )

      dispatch(setMyShopData(result.data))
      navigate("/")
    } catch (error) {
      console.log("Add item error:", error)
    } finally {
      setLoading(false)
    }
  }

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
        
        {/* Left Side: Visual Preview */}
        <div className="bg-[#8B0000] p-10 flex flex-col justify-center items-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 rounded-full -ml-20 -mb-20 blur-3xl" />
          
          <div className="relative z-10 text-center">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mb-6 mx-auto border border-white/20">
              <FaUtensils size={35} />
            </div>
            <h1 className="text-4xl font-black tracking-tighter mb-2">New Creation?</h1>
            <p className="text-white/60 text-sm font-medium">Fill in the details to add a delicious new item to your menu.</p>
          </div>

          {/* Real-time Card Preview Overlay */}
          <div className="mt-10 w-full max-w-[260px] bg-white rounded-3xl p-3 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
             <div className="h-32 bg-gray-100 rounded-2xl overflow-hidden mb-3">
                {frontendImage ? (
                  <img src={frontendImage} className="w-full h-full object-cover" alt="preview" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300"><FaCloudUploadAlt size={30}/></div>
                )}
             </div>
             <div className="px-2">
                <p className="text-gray-800 font-black text-sm truncate">{name || "Dish Name"}</p>
                <p className="text-[#8B0000] font-bold text-xs">₹{price || "0"}</p>
             </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Image Upload Area */}
            <div className="relative group">
               <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Food Image</label>
               <label className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-100 rounded-[1.5rem] bg-gray-50 hover:bg-gray-100 hover:border-[#ff4d2d]/30 transition-all">
                  <FaCloudUploadAlt size={24} className="text-gray-400 group-hover:text-[#ff4d2d] mb-2"/>
                  <span className="text-xs font-bold text-gray-500">Click to upload image</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImage} />
               </label>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Item Name</label>
                <input
                  type="text"
                  placeholder="e.g. Spicy Paneer Pizza"
                  className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 focus:bg-white transition-all outline-none"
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
                    placeholder="299"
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
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Menu Category</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)} 
                  required
                  className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 outline-none appearance-none cursor-pointer"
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
              className="w-full bg-gradient-to-r from-[#8B0000] to-[#ff4d2d] text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest shadow-xl shadow-red-200 hover:shadow-red-300 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Confirm & Add to Menu"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddItem