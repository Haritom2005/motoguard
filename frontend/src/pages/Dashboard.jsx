import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import {
  Menu, X, Home, Navigation, Activity, LogOut, 
  Disc, Wrench, Droplet, User, MapPin, Loader2, CheckCircle, PhoneCall
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import API_BASE_URL from "../config/api";

const socket = io(API_BASE_URL);

delete L.Icon.Default.prototype._getIconUrl;

const BlueIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const GreenIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Component to dynamically pan the map
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] !== 0) {
      map.flyTo(center, zoom, { animate: true });
    }
  }, [center, zoom, map]);
  return null;
}

export default function Dashboard({ onSignOut }) {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sosType, setSosType] = useState(null);
  const [requestStatus, setRequestStatus] = useState('idle'); // idle, searching, assigned
  const [userLocation, setUserLocation] = useState([28.7041, 77.1025]);
  const [mechanicData, setMechanicData] = useState(null);

  // Extract Session Data dynamically, fallback to safety strings
  const currentUser = JSON.parse(localStorage.getItem('user')) || { _id: "user123", name: "Hari" };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        () => console.log("Location Denied")
      );
    }
    socket.on("connect", () => {
      console.log("User Socket Connected");
      socket.emit("join_room", currentUser._id);
    });
    socket.on("request_accepted", (data) => {
      alert('Signal Received from Mechanic!');
      console.log('DATA HIT!', data);
      setRequestStatus('assigned');
      setMechanicData(data);
    });
    return () => {
      socket.off("connect");
      socket.off("request_accepted");
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    if (onSignOut) onSignOut();
    navigate("/");
  };

  const startSOS = (type) => {
    setSosType(type);
    setRequestStatus('searching');
    setMechanicData(null);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const currentLoc = [pos.coords.latitude, pos.coords.longitude];
        setUserLocation(currentLoc);
        setTimeout(() => {
          socket.emit("send_sos", { type: type, user: currentUser.name, userId: currentUser._id, location: currentLoc });
        }, 1500);
      });
    } else {
      setTimeout(() => {
        socket.emit("send_sos", { type: type, user: currentUser.name, userId: currentUser._id, location: userLocation });
      }, 1500);
    }
  };

  const navLinks = [
    { name: "Dashboard", icon: Home },
    { name: "My Routes", icon: Navigation },
    { name: "Support", icon: Activity },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#fdfaf5] font-sans text-slate-800 tracking-tight">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-72 flex-col bg-[#ffffff] h-screen sticky top-0 shrink-0 shadow-sm border-r border-[#fdfaf5]">
        <div className="p-8 flex items-center gap-3">
          <div className="h-8 w-8 rounded-[12px] bg-[#635bff] flex items-center justify-center text-[#ffffff] font-black text-xl">M</div>
          <span className="text-2xl font-black text-slate-900 tracking-tight">MotoGuard</span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navLinks.map((item) => {
            const active = activeSection === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveSection(item.name)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[20px] font-semibold transition-colors ${
                  active ? "bg-[#635bff] text-[#ffffff] shadow-md shadow-[#635bff]/20" : "text-slate-500 hover:bg-[#fdfaf5] hover:text-slate-900"
                }`}
              >
                <item.icon className={`h-5 w-5 ${active ? "text-[#ffffff]" : "text-[#635bff]"}`} />
                {item.name}
              </button>
            );
          })}
        </nav>
        <div className="p-6">
          <button onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-4 text-slate-500 font-semibold hover:bg-red-50 hover:text-red-500 rounded-[20px] transition-colors">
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
                const active = activeSection === item.name;
                return (
                  <button
                    key={item.name}
                    onClick={() => { setActiveSection(item.name); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-[20px] font-semibold transition-colors ${
                      active ? "bg-[#635bff] text-[#ffffff] shadow-md shadow-[#635bff]/20" : "text-slate-500 hover:bg-[#fdfaf5]"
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

      {/* Main Area */}
      <main className="flex-1 flex flex-col w-full min-w-0">
        
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#fdfaf5]/80 backdrop-blur-md px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-3 bg-[#ffffff] rounded-[24px] shadow-sm text-[#635bff]">
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight hidden sm:block">Hello, {currentUser.name}!</h1>
          </div>
          <div className="flex items-center gap-4 bg-[#ffffff] px-4 py-2.5 rounded-full shadow-sm">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">{currentUser.name}</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Activa 6G</p>
            </div>
            <div className="h-10 w-10 bg-[#fdfaf5] rounded-full flex items-center justify-center text-[#635bff]">
              <User className="h-5 w-5" />
            </div>
          </div>
        </header>

        {/* Space on mobile for header */}
        <div className="px-6 block sm:hidden flex justify-between items-center">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Hello, {currentUser.name}!</h1>
        </div>

        {/* Temporary Debug Action for User */}
        <div className="px-6 mt-4 md:px-12 flex items-center justify-end">
          <button 
            onClick={() => {
               setMechanicData({ shopName: 'Dummy Auto Works', mechanicName: 'Dummy User', eta: '5 Mins', phone: '00000 00000', location: [28.705, 77.105] });
               setRequestStatus('assigned');
            }} 
            className="text-xs font-bold text-white bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700"
          >
            Debug: Test Success State
          </button>
        </div>

        {/* Dynamic Content */}
        <div className="p-4 sm:p-8 md:p-12 max-w-7xl mx-auto w-full flex-1">
          {activeSection === "Dashboard" && (
            <div className="flex flex-col gap-10">
              
              {/* SOS Float Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Puncture */}
                <button onClick={() => startSOS("Flat Tire")} className="group bg-[#ffffff] rounded-[32px] p-8 shadow-sm flex flex-col justify-between items-start transition-all active:scale-[0.98] hover:shadow-md h-[220px]">
                  <div className="h-16 w-16 bg-[#fdfaf5] rounded-[24px] flex items-center justify-center text-[#635bff] group-hover:bg-[#635bff] group-hover:text-[#ffffff] transition-colors">
                    <Disc className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1 text-left">Puncture</h3>
                    <p className="text-slate-500 text-sm font-medium text-left">Flat tire emergency repair.</p>
                  </div>
                </button>

                {/* Engine */}
                <button onClick={() => startSOS("Engine Check")} className="group bg-[#ffffff] rounded-[32px] p-8 shadow-sm flex flex-col justify-between items-start transition-all active:scale-[0.98] hover:shadow-md h-[220px]">
                  <div className="h-16 w-16 bg-[#fdfaf5] rounded-[24px] flex items-center justify-center text-[#635bff] group-hover:bg-[#635bff] group-hover:text-[#ffffff] transition-colors">
                    <Wrench className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1 text-left">Engine</h3>
                    <p className="text-slate-500 text-sm font-medium text-left">Mechanical breakdowns.</p>
                  </div>
                </button>

                {/* Fuel */}
                <button onClick={() => startSOS("Fuel Empty")} className="group bg-[#ffffff] rounded-[32px] p-8 shadow-sm flex flex-col justify-between items-start transition-all active:scale-[0.98] hover:shadow-md h-[220px]">
                  <div className="h-16 w-16 bg-[#fdfaf5] rounded-[24px] flex items-center justify-center text-[#635bff] group-hover:bg-[#635bff] group-hover:text-[#ffffff] transition-colors">
                    <Droplet className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1 text-left">Fuel</h3>
                    <p className="text-slate-500 text-sm font-medium text-left">Out of petrol or low fluids.</p>
                  </div>
                </button>
              </div>

              {/* Loader */}
              {requestStatus === 'searching' && (
                <div className="bg-[#ffffff] rounded-[32px] p-16 shadow-sm flex flex-col items-center justify-center min-h-[300px] animate-in fade-in zoom-in-95">
                  <Loader2 className="h-14 w-14 text-[#635bff] animate-spin mb-6" />
                  <h3 className="text-2xl font-black text-slate-900 mb-2 text-center">Finding Mechanics...</h3>
                  <p className="text-slate-500 font-medium text-center">Broadcasting your {sosType} emergency.</p>
                </div>
              )}

              {/* Success Feedback */}
              {requestStatus === 'assigned' && mechanicData && (
                <div className="bg-[#ffffff] rounded-[32px] shadow-sm flex flex-col md:flex-row items-center border-[3px] border-emerald-400 p-8 md:p-12 gap-10 animate-in slide-in-from-bottom relative overflow-hidden">
                  
                  {/* Background Soft Glow */}
                  <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-100/50 rounded-full blur-[80px] pointer-events-none"></div>

                  {/* Left Icon Panel */}
                  <div className="h-32 w-32 bg-emerald-50 text-emerald-500 rounded-[32px] flex items-center justify-center shrink-0 shadow-sm relative">
                     <CheckCircle className="h-16 w-16" />
                     <div className="absolute top-0 right-0 -mr-2 -mt-2 h-6 w-6 bg-emerald-500 rounded-full animate-ping"></div>
                  </div>
                  
                  {/* Info Panel */}
                  <div className="flex-1 flex flex-col sm:text-left text-center">
                    <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest self-center sm:self-start mb-4">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Dispatch Confirmed
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">{mechanicData.shopName}</h3>
                    <p className="text-slate-500 font-bold text-lg mb-6 tracking-tight">Mechanic <span className="text-[#635bff]">{mechanicData.mechanicName}</span> • ETA <span className="text-red-500">{mechanicData.eta}</span></p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                      <a href={`tel:${mechanicData.phone}`} className="flex items-center justify-center gap-3 bg-slate-900 text-[#ffffff] px-8 py-4 rounded-[20px] font-bold hover:opacity-90 transition-all shadow-md active:scale-95">
                        <PhoneCall className="h-5 w-5 text-emerald-400" />
                        Call Mechanic
                      </a>
                      <button onClick={() => { setMechanicData(null); setRequestStatus('idle'); }} className="flex items-center justify-center gap-3 bg-[#fdfaf5] text-slate-600 px-8 py-4 rounded-[20px] font-bold hover:bg-slate-200 transition-colors active:scale-95">
                        Resolve
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Huge Map View */}
              <div className="bg-[#ffffff] p-6 lg:p-8 rounded-[32px] shadow-sm flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <MapPin className="text-[#635bff] h-6 w-6" />
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Active Map Zone</h3>
                </div>
                <div className="w-full relative h-[450px] rounded-[32px] overflow-hidden shadow-sm border border-slate-100 z-0">
                  <MapContainer center={userLocation} zoom={14} className="h-full w-full outline-none">
                    <ChangeView center={userLocation} zoom={15} />
                    <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
                    
                    {/* User Location */}
                    <Marker position={userLocation} icon={BlueIcon}>
                      <Popup className="font-sans">
                        <div className="font-bold text-center text-slate-900">My Location</div>
                      </Popup>
                    </Marker>
                    
                    {/* Mechanic Location (if accepted) */}
                    {mechanicData && mechanicData.location && (
                      <Marker position={mechanicData.location} icon={GreenIcon}>
                        <Popup className="font-sans">
                          <div className="text-center">
                            <span className="block font-black text-emerald-600 border-b border-emerald-50 pb-1 mb-1">{mechanicData.shopName}</span>
                            <span className="text-[12px] font-bold text-slate-600">{mechanicData.phone}</span>
                          </div>
                        </Popup>
                      </Marker>
                    )}
                  </MapContainer>
                </div>
              </div>

            </div>
          )}

          {activeSection !== "Dashboard" && (
            <div className="bg-[#ffffff] rounded-[32px] shadow-sm py-32 flex flex-col items-center justify-center text-center">
               <Navigation className="h-20 w-20 text-[#635bff] mb-6" />
               <h2 className="text-2xl font-black text-slate-900">{activeSection}</h2>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
