import axios from 'axios';
import React, { useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { MdOutlineMarkEmailRead, MdLockReset, MdOutlineSecurity } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';
import { ClipLoader } from 'react-spinners';

function ForgotPassword() {
    const [step, setStep] = useState(1)
    const [email, setEmail] = useState("")
    const [otp, setOtp] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [err, setErr] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSendOtp = async () => {
        setLoading(true)
        try {
            await axios.post(`${serverUrl}/api/auth/send-otp`, { email }, { withCredentials: true })
            setErr("")
            setStep(2)
        } catch (error) {
            setErr(error.response?.data?.message || "Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyOtp = async () => {
        setLoading(true)
        try {
            await axios.post(`${serverUrl}/api/auth/verify-otp`, { email, otp }, { withCredentials: true })
            setErr("")
            setStep(3)
        } catch (error) {
            setErr(error?.response?.data?.message || "Invalid OTP")
        } finally {
            setLoading(false)
        }
    }

    const handleResetPassword = async () => {
        if (newPassword !== confirmPassword) {
            setErr("Passwords do not match")
            return
        }
        setLoading(true)
        try {
            await axios.post(`${serverUrl}/api/auth/reset-password`, { email, newPassword }, { withCredentials: true })
            setErr("")
            navigate("/signin")
        } catch (error) {
            setErr(error?.response?.data?.message || "Failed to reset password")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex items-center justify-center min-h-screen p-6 bg-[#fffcfb]'>
            <div className='w-full max-w-md'>
                {/* Header Section */}
                <div className='flex items-center mb-8 relative'>
                    <button 
                        onClick={() => navigate("/signin")}
                        className='absolute -left-2 p-2 hover:bg-gray-100 rounded-full transition-all active:scale-90 text-gray-800'
                    >
                        <IoIosArrowRoundBack size={32} />
                    </button>
                    <h1 className='w-full text-center text-xl font-black text-gray-800 uppercase tracking-tighter'>Account Recovery</h1>
                </div>

                {/* Progress Tracker */}
                <div className='flex justify-between mb-10 px-4'>
                    {[1, 2, 3].map((s) => (
                        <div key={s} className='flex items-center flex-1 last:flex-none'>
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black transition-all duration-500 shadow-sm border ${step >= s ? 'bg-[#ff4d2d] border-[#ff4d2d] text-white shadow-orange-200' : 'bg-white border-gray-100 text-gray-300'}`}>
                                {s === 1 && <MdOutlineMarkEmailRead size={20} />}
                                {s === 2 && <MdOutlineSecurity size={20} />}
                                {s === 3 && <MdLockReset size={22} />}
                            </div>
                            {s !== 3 && <div className={`h-[2px] flex-1 mx-2 rounded-full transition-all duration-500 ${step > s ? 'bg-[#ff4d2d]' : 'bg-gray-100'}`} />}
                        </div>
                    ))}
                </div>

                <div className='bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-50 p-10'>
                    
                    {/* STEP 1: EMAIL */}
                    {step === 1 && (
                        <div className='space-y-6'>
                            <div className='text-center mb-4'>
                                <h2 className='text-2xl font-black text-gray-800 tracking-tight'>Enter Email</h2>
                                <p className='text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest'>We'll send a code to your inbox</p>
                            </div>
                            <div>
                                <label className='text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1 mb-2 block'>Registered Email</label>
                                <input 
                                    type="email" 
                                    className='w-full bg-gray-50 border-none rounded-2xl py-4 px-6 font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none' 
                                    placeholder='name@example.com' 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    value={email} 
                                />
                            </div>
                            <button 
                                className='w-full bg-gray-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-black transition-all active:scale-95 flex items-center justify-center'
                                onClick={handleSendOtp} 
                                disabled={loading}
                            >
                                {loading ? <ClipLoader size={20} color='white' /> : "Generate OTP"}
                            </button>
                        </div>
                    )}

                    {/* STEP 2: OTP */}
                    {step === 2 && (
                        <div className='space-y-6'>
                            <div className='text-center mb-4'>
                                <h2 className='text-2xl font-black text-gray-800 tracking-tight'>Verify OTP</h2>
                                <p className='text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest leading-relaxed'>
                                    Sent to <span className='text-gray-800'>{email}</span>
                                </p>
                            </div>
                            <div>
                                <label className='text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1 mb-2 block'>6-Digit Code</label>
                                <input 
                                    type="text" 
                                    className='w-full bg-gray-50 border-none rounded-2xl py-4 px-6 font-black text-center text-2xl tracking-[0.5em] text-[#ff4d2d] focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none' 
                                    placeholder='000000' 
                                    maxLength={6}
                                    onChange={(e) => setOtp(e.target.value)} 
                                    value={otp} 
                                />
                            </div>
                            <button 
                                className='w-full bg-gray-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-black transition-all active:scale-95 flex items-center justify-center'
                                onClick={handleVerifyOtp} 
                                disabled={loading}
                            >
                                {loading ? <ClipLoader size={20} color='white' /> : "Confirm Code"}
                            </button>
                            <p className='text-center text-[10px] font-bold text-gray-400 uppercase cursor-pointer hover:text-[#ff4d2d]' onClick={() => setStep(1)}>
                                Re-enter email address?
                            </p>
                        </div>
                    )}

                    {/* STEP 3: NEW PASSWORD */}
                    {step === 3 && (
                        <div className='space-y-5'>
                            <div className='text-center mb-4'>
                                <h2 className='text-2xl font-black text-gray-800 tracking-tight'>Secure Account</h2>
                                <p className='text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest'>Create a strong new password</p>
                            </div>
                            <div className='space-y-4'>
                                <div>
                                    <label className='text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1 mb-2 block'>New Password</label>
                                    <input 
                                        type="password" 
                                        className='w-full bg-gray-50 border-none rounded-2xl py-4 px-6 font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none' 
                                        placeholder='••••••••' 
                                        onChange={(e) => setNewPassword(e.target.value)} 
                                        value={newPassword} 
                                    />
                                </div>
                                <div>
                                    <label className='text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1 mb-2 block'>Repeat Password</label>
                                    <input 
                                        type="password" 
                                        className='w-full bg-gray-50 border-none rounded-2xl py-4 px-6 font-bold text-gray-800 focus:ring-2 focus:ring-[#ff4d2d]/20 transition-all outline-none' 
                                        placeholder='••••••••' 
                                        onChange={(e) => setConfirmPassword(e.target.value)} 
                                        value={confirmPassword} 
                                    />
                                </div>
                            </div>
                            <button 
                                className='w-full bg-[#ff4d2d] text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-orange-100 hover:bg-[#e64323] transition-all active:scale-95 flex items-center justify-center'
                                onClick={handleResetPassword} 
                                disabled={loading}
                            >
                                {loading ? <ClipLoader size={20} color='white' /> : "Update Password"}
                            </button>
                        </div>
                    )}

                    {/* Error Feedback */}
                    {err && (
                        <div className='mt-6 p-4 bg-red-50 rounded-2xl border border-red-100'>
                            <p className='text-red-500 text-[10px] font-black uppercase tracking-tighter text-center'>
                                Error: {err}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword