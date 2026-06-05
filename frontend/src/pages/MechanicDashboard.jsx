import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import {
  Menu, X, LayoutDashboard, History, Settings, LogOut, 
  Wallet, Star, Activity, User, Bell, MapPin
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import API_BASE_URL from "../config/api";

const socket = io(API_BASE_URL);

delete L.Icon.Default.prototype._getIconUrl;

const MechanicPin = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const EmergencyPin = L.divIcon({
  className: "bg-transparent",
  html: `
    <div class="relative flex h-8 w-8 items-center justify-center">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-5 w-5 bg-red-600 border-2 border-white shadow-lg"></span>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

function MechanicChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] !== 0) {
      map.flyTo(center, zoom, { animate: true });
    }
  }, [center, zoom, map]);
  return null;
}

const sampleRequests = [
  { id: 1, userName: "Suresh", problemType: "Flat Tire", distance: "1.2 km", lat: 28.706, lng: 77.104 },
  { id: 2, userName: "Sneha", problemType: "Engine Issue", distance: "3.4 km", lat: 28.699, lng: 77.100 },
];

export default function MechanicDashboard({ onSignOut }) {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [requests, setRequests] = useState(sampleRequests);
  const [sosAlert, setSosAlert] = useState(null);
  const [mechanicLoc, setMechanicLoc] = useState([28.7041, 77.1025]); // Default

  const currentMechanic = JSON.parse(localStorage.getItem('user')) || { _id: "mech1", name: "Suresh Kumar", shopName: "SK Auto Works", phone: "+91 98765 43210" };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setMechanicLoc([pos.coords.latitude, pos.coords.longitude]),
        () => console.log("Mechanic Location Denied")
      );
    }
    socket.on("receive_sos", (data) => setSosAlert(data));
    return () => socket.off("receive_sos");
  }, []);

  const handleAccept = (alertData) => {
    socket.emit('request_accepted', { 
      userId: alertData.userId,
      mechanicName: currentMechanic.name, 
      shopName: currentMechanic.shopName || `${currentMechanic.name} Autos`,
      eta: '10 Mins',
      phone: currentMechanic.phone || '+91 98765 43210',
      location: mechanicLoc 
    });
    
    const newReq = {
      id: Date.now(),
      userName: alertData.user || "Hari",
      problemType: alertData.type || "Emergency",
      distance: "Calcing...",
      lat: alertData.location ? alertData.location[0] : 28.704,
      lng: alertData.location ? alertData.location[1] : 77.102
    };
    setRequests((prev) => [newReq, ...prev]);
    setSosAlert(null);
  };

  const removeRequest = (id) => setRequests(prev => prev.filter(r => r.id !== id));

  const navLinks = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Service Logs", icon: History },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#fdfaf5] font-sans text-slate-800 tracking-tight">
      
      {/* SOS Alert Modal */}
      {sosAlert && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/30 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-[32px] bg-[#ffffff] shadow-2xl p-8 pt-10 text-center animate-in zoom-in-95">
            <div className="h-20 w-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Bell className="h-10 w-10" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">NEW EMERGENCY</h2>
            
            <div className="bg-[#fdfaf5] rounded-[24px] p-5 mb-4 flex justify-between items-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Rider</span>
              <span className="text-sm font-bold text-slate-900">{sosAlert.user}</span>
            </div>
            <div className="bg-[#fdfaf5] rounded-[24px] p-5 mb-8 flex justify-between items-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Issue</span>
              <span className="text-sm font-black text-red-500">{sosAlert.type}</span>
            </div>
            
            <div className="flex gap-4">
              <button onClick={() => setSosAlert(null)} className="flex-1 py-4.5 rounded-[24px] font-bold text-slate-600 bg-[#fdfaf5] hover:bg-slate-200 transition-colors">Silence</button>
              <button onClick={() => handleAccept(sosAlert)} className="flex-1 py-4.5 rounded-[24px] font-bold text-[#ffffff] bg-[#635bff] hover:opacity-90 shadow-md shadow-[#635bff]/20 transition-all">Accept</button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-72 flex-col bg-[#ffffff] h-screen sticky top-0 shrink-0 shadow-sm border-r border-[#fdfaf5]">
        <div className="p-8 flex items-center gap-3">
          <div className="h-8 w-8 rounded-[12px] bg-[#635bff] flex items-center justify-center text-[#ffffff] font-black text-xl">M</div>
          <span className="text-2xl font-black text-slate-900 tracking-tight">MotoGuard</span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navLinks.map((item) => {
            const active = activeNav === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveNav(item.name)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[20px] font-semibold transition-colors ${
                  active ? "bg-[#635bff] text-[#ffffff]" : "text-slate-500 hover:bg-[#fdfaf5] hover:text-slate-900"
                }`}
              >
                <item.icon className={`h-5 w-5 ${active ? "text-[#ffffff]" : "text-[#635bff]"}`} />
                {item.name}
              </button>
            );
          })}
        </nav>
        <div className="p-6">
          <button onClick={onSignOut} className="w-full flex items-center gap-4 px-5 py-4 text-slate-500 font-semibold hover:bg-red-50 hover:text-red-500 rounded-[20px] transition-all">
            <LogOut className="h-5 w-5 text-[#635bff]" /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative flex w-[280px] flex-col bg-[#ffffff] shadow-2xl h-full animate-in slide-in-from-left">
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-[12px] bg-[#635bff] flex items-center justify-center text-[#ffffff] font-black text-xl">M</div>
                <span className="text-xl font-black text-slate-900">MotoGuard</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-[#635bff] bg-[#fdfaf5] rounded-[16px]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
              {navLinks.map((item) => {
                const active = activeNav === item.name;
                return (
                  <button
                    key={item.name}
                    onClick={() => { setActiveNav(item.name); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-[20px] font-semibold transition-colors ${
                      active ? "bg-[#635bff] text-[#ffffff]" : "text-slate-500 hover:bg-[#fdfaf5]"
                    }`}
                  >
                    <item.icon className={`h-5 w-5 ${active ? "text-[#ffffff]" : "text-[#635bff]"}`} />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Core */}
      <main className="flex-1 flex flex-col w-full min-w-0">
        
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#fdfaf5]/80 backdrop-blur-md px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-3 bg-[#ffffff] rounded-[24px] shadow-sm text-[#635bff]">
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight hidden sm:block">Mechanic Command</h1>
          </div>
          <div className="flex items-center gap-4 bg-[#ffffff] px-4 py-2.5 rounded-full shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-700">Live</span>
            </div>
            <div className="h-8 w-px bg-slate-100 mx-2"></div>
            <div className="h-9 w-9 bg-[#fdfaf5] rounded-full flex items-center justify-center text-[#635bff]">
              <User className="h-4 w-4" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-8 md:p-12 max-w-7xl mx-auto w-full flex-1">
          {activeNav === "Dashboard" && (
             <div className="flex flex-col gap-10">
               
               {/* 1. Stats Row */}
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 
                 <div className="bg-[#ffffff] rounded-[32px] p-8 shadow-sm flex flex-col justify-between">
                   <div className="h-16 w-16 bg-[#fdfaf5] rounded-[24px] flex items-center justify-center text-[#635bff] mb-6">
                     <Activity className="h-8 w-8" />
                   </div>
                   <div>
                     <h3 className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-1">Total Requests</h3>
                     <p className="text-4xl font-black text-slate-900 tracking-tight">142</p>
                   </div>
                 </div>

                 <div className="bg-[#ffffff] rounded-[32px] p-8 shadow-sm flex flex-col justify-between">
                   <div className="h-16 w-16 bg-[#fdfaf5] rounded-[24px] flex items-center justify-center text-[#635bff] mb-6">
                     <Wallet className="h-8 w-8" />
                   </div>
                   <div>
                     <h3 className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-1">Earnings</h3>
                     <p className="text-4xl font-black text-slate-900 tracking-tight">₹8,450</p>
                   </div>
                 </div>

                 <div className="bg-[#ffffff] rounded-[32px] p-8 shadow-sm flex flex-col justify-between">
                   <div className="h-16 w-16 bg-[#fdfaf5] rounded-[24px] flex items-center justify-center text-[#635bff] mb-6">
                     <Star className="h-8 w-8" />
                   </div>
                   <div>
                     <h3 className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-1">Rating</h3>
                     <p className="text-4xl font-black text-slate-900 tracking-tight">4.8</p>
                   </div>
                 </div>

               </div>

               {/* 2. Middle Map Section */}
               <div className="bg-[#ffffff] p-6 lg:p-8 rounded-[32px] shadow-sm flex flex-col gap-6 w-full">
                 <div className="flex items-center gap-3 pl-2">
                   <MapPin className="text-[#635bff] h-6 w-6" />
                   <h3 className="text-2xl font-black text-slate-900 tracking-tight">Dispatch Radar</h3>
                 </div>
                 <div style={{ height: '450px', width: '100%', borderRadius: '32px', overflow: 'hidden', position: 'relative', zIndex: 0 }} className="shadow-sm border border-slate-100">
                    <MapContainer center={sosAlert && sosAlert.location ? sosAlert.location : mechanicLoc} zoom={14} style={{ height: '100%', width: '100%' }} className="outline-none">
                      <MechanicChangeView center={sosAlert && sosAlert.location ? sosAlert.location : mechanicLoc} zoom={14} />
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      
                      {/* Mechanic Base Pin */}
                      <Marker position={mechanicLoc} icon={MechanicPin}>
                        <Popup className="font-sans font-bold text-center">My Shop Location</Popup>
                      </Marker>

                      {/* Realtime Emergency Alert Marker */}
                      {sosAlert && sosAlert.location && (
                        <Marker position={sosAlert.location} icon={EmergencyPin}>
                          <Popup className="font-sans">
                            <div className="text-center w-[180px]">
                              <h3 className="font-black text-slate-900 border-b border-slate-100 pb-2 mb-2">
                                {sosAlert.user} - <span className="text-red-500">{sosAlert.type}!</span>
                              </h3>
                              <button 
                                onClick={() => handleAccept(sosAlert)}
                                className="w-full bg-[#635bff] text-white font-bold py-2 rounded-xl hover:opacity-90 active:scale-95 transition-all"
                              >
                                Accept Rescue
                              </button>
                            </div>
                          </Popup>
                        </Marker>
                      )}
                    </MapContainer>
                 </div>
               </div>
               
               {/* 3. Bottom Table Section */}
               <div className="bg-[#ffffff] p-6 sm:p-10 rounded-[32px] shadow-sm flex flex-col gap-8 w-full">
                 <h3 className="text-2xl font-black text-slate-900 tracking-tight pl-2">Recent Dispatches</h3>
                 
                 <div className="flex flex-col gap-6">
                   {requests.length === 0 ? (
                     <div className="text-center text-[#635bff] font-bold py-16 bg-[#fdfaf5] rounded-[32px]">All Requests Cleared</div>
                   ) : (
                     requests.map(req => (
                       <div key={req.id} className="bg-[#fdfaf5] p-6 sm:p-8 rounded-[32px] flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all hover:shadow-md">
                         
                         <div className="flex items-center gap-6">
                           <div className="h-16 w-16 rounded-[24px] bg-[#ffffff] flex items-center justify-center font-black text-[#635bff] text-2xl shrink-0 shadow-sm">
                             {req.userName.charAt(0)}
                           </div>
                           <div className="flex flex-col gap-2">
                             <p className="font-bold text-slate-900 text-xl tracking-tight">{req.userName}</p>
                             <div className="flex flex-wrap items-center gap-3">
                               <span className="bg-[#ffffff] shadow-sm text-slate-600 text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-[12px]">
                                 {req.distance}
                               </span>
                               <span className="bg-[#ffffff] shadow-sm text-red-500 text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-[12px]">
                                 {req.problemType}
                               </span>
                             </div>
                           </div>
                         </div>
                         
                         <button onClick={() => removeRequest(req.id)} className="w-full sm:w-auto text-sm font-bold bg-[#635bff] text-[#ffffff] px-8 py-5 rounded-[20px] hover:opacity-90 shadow-md shadow-[#635bff]/20 active:scale-[0.98] transition-all">
                           Finish Job
                         </button>

                       </div>
                     ))
                   )}
                 </div>
               </div>

             </div>
          )}

          {activeNav !== "Dashboard" && (
            <div className="bg-[#ffffff] rounded-[32px] shadow-sm py-32 flex flex-col items-center justify-center text-center">
              <Settings className="h-20 w-20 text-[#635bff] mb-6" />
              <h2 className="text-2xl font-black text-slate-900">{activeNav}</h2>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
