import React, { useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from 'react-router-dom';
import axios from "axios"
import { serverUrl } from '../App';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase';
import { ClipLoader } from "react-spinners"
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function SignUp() {
    const [showPassword, setShowPassword] = useState(false)
    const [role, setRole] = useState("user")
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [mobile, setMobile] = useState("")
    const [err, setErr] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleSignUp = async () => {
        setLoading(true)
        try {
            const result = await axios.post(`${serverUrl}/api/auth/signup`, {
                fullName, email, password, mobile, role
            }, { withCredentials: true })
            dispatch(setUserData(result.data))
            setErr("")
        } catch (error) {
            setErr(error?.response?.data?.message || "Registration failed")
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleAuth = async () => {
        if (!mobile) {
            return setErr("Mobile number is required for Google Sign-up")
        }
        const provider = new GoogleAuthProvider()
        try {
            const result = await signInWithPopup(auth, provider)
            const { data } = await axios.post(`${serverUrl}/api/auth/google-auth`, {
                fullName: result.user.displayName,
                email: result.user.email,
                role,
                mobile
            }, { withCredentials: true })
            dispatch(setUserData(data))
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='min-h-screen w-full flex items-center justify-center p-6 bg-[#fffcfb]'>
            <div className='w-full max-w-lg bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-100 p-10 relative overflow-hidden'>
                
                {/* Branding Section */}
                <div className='text-center mb-8'>
                    <div className="inline-block px-4 py-1.5 mb-4 bg-orange-50 rounded-full border border-orange-100">
                        <span className="text-[10px] font-black text-[#ff4d2d] uppercase tracking-[0.2em]">Join the family</span>
                    </div>
                    <h1 className='text-5xl font-black italic text-gray-900 tracking-tighter mb-2'>QuickBite</h1>
                    <p className='text-gray-400 text-xs font-bold uppercase tracking-widest leading-relaxed'>Create an account to start your food journey</p>
                </div>

                <div className='space-y-4'>
                    {/* Full Name & Email Group */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1'>Full Name</label>
                            <input 
                                type="text" 
                                className='w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none placeholder:text-gray-300' 
                                placeholder='John Doe' 
                                onChange={(e) => setFullName(e.target.value)} 
                                value={fullName} 
                            />
                        </div>
                        <div>
                            <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1'>Email Address</label>
                            <input 
                                type="email" 
                                className='w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none placeholder:text-gray-300' 
                                placeholder='name@email.com' 
                                onChange={(e) => setEmail(e.target.value)} 
                                value={email} 
                            />
                        </div>
                    </div>

                    {/* Mobile & Password Group */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1'>Mobile No</label>
                            <input 
                                type="tel" 
                                className='w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none placeholder:text-gray-300' 
                                placeholder='+91 00000 00000' 
                                onChange={(e) => setMobile(e.target.value)} 
                                value={mobile} 
                            />
                        </div>
                        <div className='relative'>
                            <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1'>Security Key</label>
                            <div className='relative'>
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    className='w-full bg-gray-50 border-none px-6 py-4 rounded-2xl font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none placeholder:text-gray-300' 
                                    placeholder='••••••••' 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    value={password} 
                                />
                                <button 
                                    className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ff4d2d] transition-colors p-1' 
                                    onClick={() => setShowPassword(prev => !prev)}
                                >
                                    {showPassword ? <FaRegEyeSlash size={18} /> : <FaRegEye size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Role Selection */}
                    <div>
                        <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 block ml-1'>Choose Your Role</label>
                        <div className='flex gap-2 bg-gray-50 p-1.5 rounded-[1.5rem]'>
                            {["user", "owner", "deliveryBoy"].map((r) => (
                                <button
                                    key={r}
                                    className={`flex-1 py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all duration-300 cursor-pointer ${role === r ? 'bg-white text-[#ff4d2d] shadow-sm scale-100' : 'text-gray-400 hover:text-gray-600'}`}
                                    onClick={() => setRole(r)}
                                >
                                    {r === "deliveryBoy" ? "Delivery" : r}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Error Feedback */}
                    {err && (
                        <div className='bg-red-50 border border-red-100 p-3 rounded-xl text-center animate-shake'>
                            <p className='text-red-500 text-[10px] font-black uppercase tracking-tighter'>Error: {err}</p>
                        </div>
                    )}

                    {/* Main Actions */}
                    <div className='pt-4 space-y-4'>
                        <button 
                            className='w-full bg-[#111] hover:bg-black text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center'
                            onClick={handleSignUp} 
                            disabled={loading}
                        >
                            {loading ? <ClipLoader size={20} color='white' /> : "Create Account"}
                        </button>

                        <div className="flex items-center gap-4 my-2">
                            <div className="h-[1px] flex-1 bg-gray-100"></div>
                            <span className="text-[10px] font-black text-gray-300 uppercase">Social Connect</span>
                            <div className="h-[1px] flex-1 bg-gray-100"></div>
                        </div>

                        <button 
                            className='w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-100 text-gray-800 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-gray-50 transition-all active:scale-95' 
                            onClick={handleGoogleAuth}
                        >
                            <FcGoogle size={22} />
                            Join with Google
                        </button>
                    </div>

                    {/* Footer Toggle */}
                    <p className='text-center mt-8 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]'>
                        Already part of QuickBite? <span className='text-[#ff4d2d] cursor-pointer font-black ml-1 hover:underline underline-offset-4' onClick={() => navigate("/signin")}>Log In</span>
                    </p>
                </div>

                {/* Decorative Bottom Corner */}
                <div className='absolute -bottom-10 -left-10 w-32 h-32 bg-[#ff4d2d]/5 rounded-full blur-3xl'></div>
            </div>
        </div>
    )
}

export default SignUp