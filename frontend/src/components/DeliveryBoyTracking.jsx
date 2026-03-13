import React from 'react'
import scooter from "../assets/scooter.png"
import home from "../assets/home.png"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet'
import { FaMotorcycle, FaHome, FaLocationArrow } from 'react-icons/fa'

// Professional Shadow & Animation for Icons
const deliveryBoyIcon = new L.Icon({
    iconUrl: scooter,
    iconSize: [45, 45],
    iconAnchor: [22, 45],
    popupAnchor: [0, -40],
    className: "drop-shadow-2xl animate-pulse-slow"
})

const customerIcon = new L.Icon({
    iconUrl: home,
    iconSize: [45, 45],
    iconAnchor: [22, 45],
    popupAnchor: [0, -40],
    className: "drop-shadow-2xl"
})

function DeliveryBoyTracking({ data }) {
    const deliveryBoyLat = data.deliveryBoyLocation.lat
    const deliveryBoylon = data.deliveryBoyLocation.lon
    const customerLat = data.customerLocation.lat
    const customerlon = data.customerLocation.lon

    const path = [
        [deliveryBoyLat, deliveryBoylon],
        [customerLat, customerlon]
    ]

    // Calculating center to keep both markers visible
    const center = [(deliveryBoyLat + customerLat) / 2, (deliveryBoylon + customerlon) / 2]

    return (
        <div className='relative w-full h-[450px] mt-4 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white group'>
            
            {/* FLOATING STATUS BADGE */}
            <div className='absolute top-4 left-4 z-[1000] bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3'>
                <div className='w-10 h-10 bg-[#8B0000] rounded-xl flex items-center justify-center text-white'>
                    <FaMotorcycle size={20} className='animate-bounce' />
                </div>
                <div>
                    <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none'>Live Tracking</p>
                    <h4 className='text-sm font-black text-gray-800 tracking-tight'>Rider is nearby</h4>
                </div>
            </div>

            <MapContainer
                className="w-full h-full grayscale-[0.2]"
                center={center}
                zoom={14}
                zoomControl={false} // Cleaner UI without default buttons
            >
                {/* Modern "CartoDB Positron" Tiles (Clean & Premium Look) */}
                <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />

                <Marker position={[deliveryBoyLat, deliveryBoylon]} icon={deliveryBoyIcon}>
                    <Popup className="custom-popup">Rider Location</Popup>
                </Marker>

                <Marker position={[customerLat, customerlon]} icon={customerIcon}>
                    <Popup className="custom-popup">Your Home</Popup>
                </Marker>

                {/* Dashed Path for Modern Navigation Feel */}
                <Polyline 
                    positions={path} 
                    pathOptions={{
                        color: '#8B0000', 
                        weight: 4, 
                        dashArray: '10, 15', 
                        lineCap: 'round',
                        opacity: 0.6
                    }} 
                />
            </MapContainer>

            {/* QUICK STATS OVERLAY */}
            <div className='absolute bottom-4 left-4 right-4 z-[1000] flex justify-center'>
                <div className='bg-gray-900/95 backdrop-blur-lg text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-8'>
                    <div className='text-center'>
                        <p className='text-[10px] font-bold text-gray-400 uppercase tracking-tighter'>Distance</p>
                        <p className='text-lg font-black tracking-tighter'>1.2 KM</p>
                    </div>
                    <div className='w-[1px] h-8 bg-gray-700'></div>
                    <div className='text-center'>
                        <p className='text-[10px] font-bold text-gray-400 uppercase tracking-tighter'>Estimated Time</p>
                        <p className='text-lg font-black tracking-tighter text-[#ff4d2d]'>4 MINS</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DeliveryBoyTracking