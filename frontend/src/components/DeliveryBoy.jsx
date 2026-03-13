import React, { useEffect, useState } from 'react';
import Nav from './Nav';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { serverUrl } from '../App';
import DeliveryBoyTracking from './DeliveryBoyTracking';
import { ClipLoader } from 'react-spinners';
import { FaWallet, FaRoute, FaCheckCircle, FaMapMarkerAlt, FaBoxOpen } from "react-icons/fa";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell
} from 'recharts';

function DeliveryBoy() {
  const { userData, socket } = useSelector((state) => state.user);

  const [currentOrder, setCurrentOrder] = useState(null);
  const [availableAssignments, setAvailableAssignments] = useState([]);
  const [otp, setOtp] = useState('');
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [todayDeliveries, setTodayDeliveries] = useState([]);
  const [deliveryBoyLocation, setDeliveryBoyLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const ratePerDelivery = 50;
  const totalEarning = (todayDeliveries || []).reduce(
    (sum, d) => sum + (d.count || 0) * ratePerDelivery,
    0
  );

  // ------------------- Geolocation & Socket Logic (Same as before) -------------------
  useEffect(() => {
    if (!socket || userData.role !== 'deliveryBoy') return;
    let watchId;
    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setDeliveryBoyLocation({ lat: latitude, lon: longitude });
          socket.emit('updateLocation', { latitude, longitude, userId: userData._id });
        },
        (error) => console.log(error),
        { enableHighAccuracy: true }
      );
    }
    return () => watchId && navigator.geolocation.clearWatch(watchId);
  }, [socket, userData]);

  const getAssignments = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/order/get-assignments`, { withCredentials: true });
      setAvailableAssignments(result.data || []);
    } catch (error) { console.log(error); }
  };

  const getCurrentOrder = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/order/get-current-order`, { withCredentials: true });
      setCurrentOrder(result.data || null);
    } catch (error) { console.log(error); }
  };

  const handleTodayDeliveries = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/order/get-today-deliveries`, { withCredentials: true });
      setTodayDeliveries(result.data || []);
    } catch (error) { console.log(error); }
  };

  const acceptOrder = async (assignmentId) => {
    try {
      await axios.get(`${serverUrl}/api/order/accept-order/${assignmentId}`, { withCredentials: true });
      getCurrentOrder();
      setAvailableAssignments(prev => prev.filter(a => a.assignmentId !== assignmentId));
    } catch (error) { console.log(error); }
  };

  const sendOtp = async () => {
    setLoading(true);
    try {
      await axios.post(`${serverUrl}/api/order/send-delivery-otp`, 
        { orderId: currentOrder._id, shopOrderId: currentOrder.shopOrder._id }, 
        { withCredentials: true }
      );
      setShowOtpBox(true);
    } catch (error) { console.log(error); } finally { setLoading(false); }
  };

  const verifyOtp = async () => {
    setMessage('');
    try {
      const result = await axios.post(`${serverUrl}/api/order/verify-delivery-otp`, 
        { orderId: currentOrder._id, shopOrderId: currentOrder.shopOrder._id, otp }, 
        { withCredentials: true }
      );
      setMessage(result.data.message || 'Verified!');
      setTimeout(() => {
        setCurrentOrder(null);
        setOtp('');
        setShowOtpBox(false);
        handleTodayDeliveries();
      }, 1500);
    } catch (error) { console.log(error); }
  };

  useEffect(() => {
    if (!socket) return;
    const handleNewAssignment = (data) => setAvailableAssignments((prev) => [...(prev || []), data]);
    socket.on('newAssignment', handleNewAssignment);
    return () => socket.off('newAssignment', handleNewAssignment);
  }, [socket]);

  useEffect(() => {
    if (!userData) return;
    getAssignments();
    getCurrentOrder();
    handleTodayDeliveries();
  }, [userData]);

  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] text-white flex flex-col items-center pb-10">
      <Nav />
      <div className="h-20"></div>

      <main className="w-full max-w-5xl px-4 flex flex-col gap-6">
        
        {/* 1. TOP PROFILE BENTO CARD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 flex items-center gap-6 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-[#8B0000] flex items-center justify-center text-3xl font-black border-4 border-white/10 shadow-lg shadow-red-900/20">
              {userData.fullName[0]}
            </div>
            <div>
              <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px]">Rider Active</p>
              <h1 className="text-3xl font-black tracking-tighter">Hey, {userData.fullName}</h1>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-400 font-medium">
                <FaMapMarkerAlt className="text-[#ff4d2d]" />
                {deliveryBoyLocation ? `${deliveryBoyLocation.lat.toFixed(4)}, ${deliveryBoyLocation.lon.toFixed(4)}` : "Locating..."}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#8B0000] to-[#ff4d2d] rounded-[2.5rem] p-8 flex flex-col justify-center items-center shadow-xl shadow-red-900/20">
            <FaWallet className="text-white/50 text-3xl mb-2" />
            <p className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Today's Earnings</p>
            <h2 className="text-4xl font-black tracking-tighter">₹{totalEarning}</h2>
          </div>
        </div>

        {/* 2. STATS & ANALYTICS */}
        <div className="bg-[#1a1a1a] border border-white/5 rounded-[2.5rem] p-8">
          <h3 className="text-xl font-black mb-6 flex items-center gap-2">
            <FaRoute className="text-[#ff4d2d]" /> Delivery Performance
          </h3>
          <div className="w-full h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={todayDeliveries}>
                <XAxis dataKey="hour" stroke="#444" fontSize={10} tickFormatter={(h) => `${h}:00`} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{backgroundColor: '#111', border: 'none', borderRadius: '15px', fontSize: '12px'}}
                />
                <Bar dataKey="count" radius={[10, 10, 0, 0]}>
                  {todayDeliveries.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#8B0000' : '#ff4d2d'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. CURRENT TASK (The High-Priority Card) */}
        {currentOrder ? (
          <div className="bg-white text-gray-900 rounded-[2.5rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-500">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="bg-green-100 text-green-700 text-[10px] font-black px-3 py-1 rounded-full uppercase">Active Delivery</span>
                <h2 className="text-2xl font-black mt-2">{currentOrder?.shopOrder?.shop?.name}</h2>
                <p className="text-gray-500 text-sm font-medium max-w-xs">{currentOrder?.deliveryAddress?.text}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Earnings</p>
                <p className="text-xl font-black text-[#8B0000]">₹{ratePerDelivery}</p>
              </div>
            </div>

            <div className="rounded-[2rem] overflow-hidden border-4 border-gray-50 mb-6">
              <DeliveryBoyTracking
                data={{
                  deliveryBoyLocation: deliveryBoyLocation || {
                    lat: userData.location.coordinates[1],
                    lon: userData.location.coordinates[0],
                  },
                  customerLocation: {
                    lat: currentOrder.deliveryAddress.latitude,
                    lon: currentOrder.deliveryAddress.longitude,
                  },
                }}
              />
            </div>

            {!showOtpBox ? (
              <button
                onClick={sendOtp}
                disabled={loading}
                className="w-full bg-gray-900 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-black transition-all active:scale-95 shadow-xl"
              >
                {loading ? <ClipLoader size={20} color="white" /> : <><FaCheckCircle /> Reach Destination & Send OTP</>}
              </button>
            ) : (
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Customer Verification</p>
                <input
                  type="number"
                  placeholder="Enter 4-digit OTP"
                  className="w-full bg-white border-2 border-gray-100 px-6 py-4 rounded-2xl text-xl font-black focus:border-[#ff4d2d] focus:outline-none mb-4"
                  onChange={(e) => setOtp(e.target.value)}
                  value={otp}
                />
                {message && <p className="text-center text-green-600 font-bold mb-4 animate-bounce">{message}</p>}
                <button
                  onClick={verifyOtp}
                  className="w-full bg-[#ff4d2d] text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-red-200"
                >
                  Verify & Complete Delivery
                </button>
              </div>
            )}
          </div>
        ) : (
          /* 4. AVAILABLE ASSIGNMENTS */
          <div className="bg-[#1a1a1a] border border-white/5 rounded-[2.5rem] p-8">
            <h1 className="text-xl font-black mb-6 flex items-center gap-2">
              <FaBoxOpen className="text-[#ff4d2d]" /> Incoming Requests
            </h1>
            <div className="grid grid-cols-1 gap-4">
              {availableAssignments?.length > 0 ? (
                availableAssignments.map((a, index) => (
                  <div className="group bg-white/5 hover:bg-white/10 border border-white/5 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all" key={index}>
                    <div>
                      <h4 className="font-black text-lg">{a?.shopName}</h4>
                      <p className="text-gray-500 text-xs font-medium max-w-sm">{a?.deliveryAddress.text}</p>
                      <div className="flex gap-4 mt-2">
                        <span className="text-[10px] font-bold text-[#ff4d2d] uppercase">{a.items.length} Items</span>
                        <span className="text-[10px] font-bold text-green-500 uppercase">₹{a.subtotal} Bill</span>
                      </div>
                    </div>
                    <button
                      className="bg-white text-black font-black px-8 py-3 rounded-2xl text-sm hover:bg-[#ff4d2d] hover:text-white transition-all active:scale-95"
                      onClick={() => acceptOrder(a.assignmentId)}
                    >
                      Accept Task
                    </button>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center flex flex-col items-center opacity-20">
                  <ClipLoader size={30} color="white" />
                  <p className="text-xs font-bold uppercase tracking-[0.3em] mt-4">Waiting for new orders...</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default DeliveryBoy;