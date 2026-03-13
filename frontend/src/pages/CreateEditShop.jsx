import React, { useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaUtensils, FaStore, FaMapMarkerAlt, FaCloudUploadAlt } from "react-icons/fa";
import axios from 'axios';
import { serverUrl } from '../App';
import { setMyShopData } from '../redux/ownerSlice';
import { ClipLoader } from 'react-spinners';

function CreateEditShop() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { myShopData } = useSelector(state => state.owner)
  const { currentCity, currentState, currentAddress } = useSelector(state => state.user)

  const [name, setName] = useState(myShopData?.name || "")
  const [address, setAddress] = useState(myShopData?.address || currentAddress)
  const [city, setCity] = useState(myShopData?.city || currentCity)
  const [state, setState] = useState(myShopData?.state || currentState)
  const [frontendImage, setFrontendImage] = useState(myShopData?.image || null)
  const [backendImage, setBackendImage] = useState(null)
  const [loading, setLoading] = useState(false)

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
      formData.append("city", city)
      formData.append("state", state)
      formData.append("address", address)
      if (backendImage) {
        formData.append("image", backendImage)
      }
      const result = await axios.post(`${serverUrl}/api/shop/create-edit`, formData, { withCredentials: true })
      dispatch(setMyShopData(result.data))
      navigate("/")
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fffcfb] flex items-center justify-center p-4 md:p-10 relative">
      {/* Premium Back Button */}
      <button 
        className="absolute top-8 left-8 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-gray-800 hover:bg-[#ff4d2d] hover:text-white transition-all active:scale-90 z-50 border border-gray-50"
        onClick={() => navigate("/")}
      >
        <IoIosArrowRoundBack size={32} />
      </button>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.06)] overflow-hidden border border-gray-100">
        
        {/* LEFT: BRANDING PREVIEW PANEL */}
        <div className="bg-[#111] p-12 flex flex-col justify-between text-white relative overflow-hidden">
          {/* Abstract background shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#ff4d2d]/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <div className="w-16 h-16 bg-[#ff4d2d] rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-orange-500/20">
              <FaStore size={28} />
            </div>
            <h1 className="text-4xl font-black tracking-tight leading-tight">
              {myShopData ? "Refine Your\nPresence" : "Launch Your\nBusiness"}
            </h1>
            <p className="text-gray-400 mt-4 text-sm font-medium max-w-xs leading-relaxed">
              Your shop profile is the first thing customers see. Make it professional and inviting.
            </p>
          </div>

          {/* REAL-TIME MINI CARD PREVIEW */}
          <div className="relative z-10 mt-12 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2.5rem]">
            <div className="h-40 bg-white/10 rounded-[1.5rem] overflow-hidden mb-4 flex items-center justify-center">
              {frontendImage ? (
                <img src={frontendImage} className="w-full h-full object-cover" alt="Shop Preview" />
              ) : (
                <FaUtensils size={40} className="text-white/20" />
              )}
            </div>
            <div>
              <p className="text-xs font-black text-[#ff4d2d] uppercase tracking-[0.2em] mb-1">Preview</p>
              <h3 className="text-xl font-black truncate">{name || "Untitled Shop"}</h3>
              <div className="flex items-center gap-2 text-gray-400 mt-2 text-xs">
                <FaMapMarkerAlt size={10} className="text-[#ff4d2d]" />
                <span className="truncate">{city || "City"}, {state || "State"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: CONFIGURATION FORM */}
        <div className="p-10 md:p-16">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Image Upload Hub */}
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 block ml-1">Store Banner</label>
              <label className="group cursor-pointer relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-100 rounded-[2rem] bg-gray-50 hover:bg-gray-100 hover:border-[#ff4d2d]/30 transition-all overflow-hidden">
                {frontendImage ? (
                    <div className="absolute inset-0 w-full h-full">
                        <img src={frontendImage} className="w-full h-full object-cover opacity-40" alt="Preview" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40">
                            <FaCloudUploadAlt size={24} className="text-gray-800" />
                            <span className="text-[10px] font-black uppercase text-gray-800 mt-1">Change Photo</span>
                        </div>
                    </div>
                ) : (
                    <>
                        <FaCloudUploadAlt size={30} className="text-gray-300 group-hover:text-[#ff4d2d] transition-colors" />
                        <span className="text-[10px] font-black text-gray-400 uppercase mt-2">Upload Branding</span>
                    </>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </label>
            </div>

            <div className="space-y-4">
              {/* Shop Name */}
              <div className="group">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1">Establishment Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. The Italian Kitchen" 
                  className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none"
                  onChange={(e)=>setName(e.target.value)}
                  value={name}
                  required
                />
              </div>

              {/* Location Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1">City</label>
                  <input 
                    type="text" 
                    placeholder="City" 
                    className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 outline-none" 
                    onChange={(e)=>setCity(e.target.value)}
                    value={city}
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1">State</label>
                  <input 
                    type="text" 
                    placeholder="State" 
                    className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 outline-none" 
                    onChange={(e)=>setState(e.target.value)}
                    value={state}
                    required
                  />
                </div>
              </div>

              {/* Full Address */}
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1">Detailed Street Address</label>
                <textarea 
                  rows="2"
                  placeholder="Street, Landmark, Area..." 
                  className="w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 outline-none resize-none" 
                  onChange={(e)=>setAddress(e.target.value)}
                  value={address}
                  required
                />
              </div>
            </div>

            {/* Action Button */}
            <button 
              className="w-full bg-gradient-to-r from-[#111] to-[#333] text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-70"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Save Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateEditShop