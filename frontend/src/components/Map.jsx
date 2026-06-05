import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import useCollection from "../hooks/useCollection";
import { Search } from "lucide-react";

// Fix Leaflet Default Icon issue
delete L.Icon.Default.prototype._getIconUrl;

// Custom Icons
const UserIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const MechanicIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const EmergencyIcon = L.divIcon({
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

// Component to dynamically pan the map
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

export default function Map({ requests, activeAlert, onAccept, centerLoc }) {
  const { data: usersData, loading } = useCollection("users");
  const [center, setCenter] = useState(centerLoc || [28.7041, 77.1025]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (centerLoc) setCenter(centerLoc);
  }, [centerLoc]);

  const handleSearch = (e) => {
    e.preventDefault();
    const found = usersData.find((u) => u.name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (found && found.lat && found.lng) {
      setCenter([found.lat, found.lng]);
    } else {
      alert("User/Mechanic not found!");
    }
  };

  return (
    <div className="h-[300px] lg:h-auto min-h-[400px] bg-[#f5f0e8] rounded-[24px] overflow-hidden relative z-0 shadow-sm border border-slate-100">
      
      {/* Search Bar Float */}
      <div className="absolute top-4 left-4 z-[400] w-64 bg-white rounded-[20px] shadow-lg flex items-center px-4 py-2 hover:shadow-xl transition-shadow border border-slate-100">
        <form onSubmit={handleSearch} className="flex items-center w-full">
          <Search className="h-4 w-4 text-slate-400 mr-2 shrink-0" />
          <input 
            type="text" 
            placeholder="Search users..." 
            className="w-full bg-transparent text-sm font-medium outline-none text-slate-700 placeholder-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      <MapContainer center={center} zoom={13} className="h-full w-full outline-none">
        <ChangeView center={center} zoom={14} />
        <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
        
        {/* Render Users & Mechanics */}
        {!loading && usersData.map((user) => (
          <Marker 
            key={user._id} 
            position={[user.lat, user.lng]} 
            icon={user.role === 'mechanic' ? MechanicIcon : UserIcon}
          >
            <Popup className="font-sans">
              <div className="text-center font-medium">
                <span className="block font-bold text-slate-900 border-b border-slate-100 pb-1 mb-1">{user.name}</span>
                <span className={`text-[11px] uppercase tracking-widest font-black ${user.role === 'mechanic' ? 'text-[#635bff]' : 'text-slate-600'}`}>
                  {user.role}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Existing SOS Dispatch Pins from Mechanic Dashboard props */}
        {requests && requests.map(req => (
          <Marker key={req.id} position={[req.lat, req.lng]} icon={UserIcon}>
             <Popup><strong>{req.userName}</strong><br/><span className="text-red-500 font-bold">{req.problemType}</span></Popup>
          </Marker>
        ))}

        {/* Real-time Emergency Alert Marker */}
        {activeAlert && activeAlert.location && (
          <Marker position={[activeAlert.location[0], activeAlert.location[1]]} icon={EmergencyIcon}>
            <Popup className="font-sans">
              <div className="text-center w-[180px]">
                <h3 className="font-black text-slate-900 border-b border-slate-100 pb-2 mb-2">
                  {activeAlert.user} - <span className="text-red-500">{activeAlert.type}!</span>
                </h3>
                {onAccept && (
                  <button 
                    onClick={() => onAccept(activeAlert)}
                    className="w-full bg-[#635bff] text-white font-bold py-2 rounded-lg hover:opacity-90 active:scale-95 transition-all"
                  >
                    Accept Rescue
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
