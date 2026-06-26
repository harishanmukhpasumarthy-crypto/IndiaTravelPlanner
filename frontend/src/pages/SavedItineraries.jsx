// src/pages/SavedItineraries.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  Heart, 
  Calendar, 
  Coins, 
  Trash2, 
  Compass, 
  MapPin, 
  ArrowRight,
  Clock,
  Sparkles
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix dynamic marker icon loading issues in Vite bundling
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Helper component to center map on selected saved itinerary coordinates
function FocusRouteBounds({ points }) {
  const map = useMap();
  useEffect(() => {
    if (points.length > 0) {
      if (points.length === 1) {
        map.setView(points[0], 10, { animate: true });
      } else {
        const bounds = L.latLngBounds(points);
        map.fitBounds(bounds, { padding: [40, 40], animate: true });
      }
    }
  }, [points, map]);
  return null;
}

// Fallback local saved itineraries if database is offline or empty
const FALLBACK_SAVED = [
  {
    id: 999,
    title: "My Kerala Nature Tour",
    days: 2,
    budget: 8000,
    createdAt: new Date().toISOString(),
    attractions: [
      {
        dayNumber: 1,
        attraction: {
          id: 2,
          name: "Munnar Tea Hills",
          description: "A scenic hill station situated at the confluence of three mountain streams, famous for its sprawling, velvety tea plantations and mist.",
          category: "Nature",
          budget: 3000,
          latitude: 10.0889,
          longitude: 77.0595,
          imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
          bestTime: "Sep - May",
          state: { name: "Kerala" }
        }
      },
      {
        dayNumber: 2,
        attraction: {
          id: 5,
          name: "Athirappilly Waterfalls",
          description: "Popularly known as the 'Niagara of India', this massive 80-foot waterfall is surrounded by dense, biodiverse rainforests.",
          category: "Nature",
          budget: 700,
          latitude: 10.2851,
          longitude: 76.5698,
          imageUrl: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=800&q=80",
          bestTime: "Jun - Nov",
          state: { name: "Kerala" }
        }
      }
    ]
  }
];

export default function SavedItineraries() {
  const navigate = useNavigate();
  const [itineraries, setItineraries] = useState([]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchItineraries = () => {
    setLoading(true);
    api.get('/api/itineraries')
      .then((res) => {
        setItineraries(res.data.length > 0 ? res.data : FALLBACK_SAVED);
        setLoading(false);
      })
      .catch(() => {
        setItineraries(FALLBACK_SAVED);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchItineraries();
  }, []);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this itinerary?")) return;

    api.delete(`/api/itineraries/${id}`)
      .then(() => {
        // Refresh local listings
        const updated = itineraries.filter(it => it.id !== id);
        setItineraries(updated);
        if (selectedIdx >= updated.length) {
          setSelectedIdx(Math.max(0, updated.length - 1));
        }
      })
      .catch(() => {
        // Fallback delete simulation
        const updated = itineraries.filter(it => it.id !== id);
        setItineraries(updated);
        if (selectedIdx >= updated.length) {
          setSelectedIdx(Math.max(0, updated.length - 1));
        }
      });
  };

  const activeItinerary = itineraries[selectedIdx] || null;

  // Extract map route lines for active itinerary
  const routePoints = activeItinerary
    ? activeItinerary.attractions.map(d => [d.attraction.latitude, d.attraction.longitude])
    : [];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-neutral-200 pb-4">
        <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Saved Itineraries</h1>
        <p className="text-neutral-500 mt-1">Review, recall, and manage your saved custom plans.</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-3">
          <Compass className="h-10 w-10 text-primary-600 animate-spin" />
          <p className="text-neutral-500 font-medium">Loading saved library...</p>
        </div>
      ) : itineraries.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-neutral-200 p-8 max-w-md mx-auto shadow-sm space-y-4">
          <Heart className="h-12 w-12 text-neutral-300 mx-auto" />
          <h3 className="text-xl font-bold text-neutral-800">Your library is empty</h3>
          <p className="text-neutral-500 text-sm">
            Generate customized routes using our planner panel first, then pin them to save them here.
          </p>
          <button
            onClick={() => navigate('/planner')}
            className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold text-xs shadow-md transition"
          >
            Go to Trip Planner
          </button>
        </div>
      ) : (
        /* Split layout container */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Itinerary list directory */}
          <div className="lg:col-span-4 space-y-4 h-[calc(100vh-16rem)] overflow-y-auto pr-2">
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider pl-1">
              Saved Trips ({itineraries.length})
            </span>
            {itineraries.map((it, index) => (
              <div
                key={it.id}
                onClick={() => setSelectedIdx(index)}
                className={`p-5 rounded-2xl border cursor-pointer transition relative overflow-hidden flex flex-col justify-between ${
                  selectedIdx === index
                    ? 'bg-primary-50/50 border-primary-300 shadow-sm'
                    : 'bg-white border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                {selectedIdx === index && (
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-600" />
                )}
                
                <div className="space-y-1">
                  <h3 className="font-bold text-neutral-900 leading-snug">{it.title}</h3>
                  <div className="flex gap-3 text-[11px] font-semibold text-neutral-400">
                    <span>{it.days} Day{it.days > 1 ? 's' : ''}</span>
                    <span>•</span>
                    <span>Target: ₹{it.budget}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4 border-t border-neutral-100/70 pt-3 text-[10px] text-neutral-400 font-semibold uppercase">
                  <span>Saved {new Date(it.createdAt).toLocaleDateString()}</span>
                  <button
                    onClick={(e) => handleDelete(it.id, e)}
                    className="p-2 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                    title="Delete Itinerary"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Detailed Timeline & Polyline Route Map */}
          {activeItinerary && (
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Timeline list inside detail layout */}
              <div className="md:col-span-7 space-y-4 h-[calc(100vh-16rem)] overflow-y-auto pr-2">
                <div className="bg-neutral-100 p-4 rounded-2xl border border-neutral-200/50">
                  <h3 className="font-bold text-neutral-900 text-base">{activeItinerary.title} Details</h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Estimated Cost: <strong>₹{activeItinerary.attractions.reduce((sum, a) => sum + a.attraction.budget, 0)}</strong>
                  </p>
                </div>

                <div className="space-y-4">
                  {activeItinerary.attractions.map((day) => (
                    <div 
                      key={day.dayNumber} 
                      className="bg-white border border-neutral-200 rounded-2xl p-4 shadow-sm relative overflow-hidden flex gap-4 group"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-500" />
                      
                      {/* Image Thumbnail */}
                      <div className="w-20 h-20 bg-neutral-100 rounded-xl overflow-hidden flex-shrink-0">
                        <img 
                          src={day.attraction.imageUrl} 
                          alt={day.attraction.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>

                      {/* Detail Text */}
                      <div className="flex-grow space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="px-2 py-0.5 bg-primary-50 text-primary-600 text-[9px] font-extrabold rounded uppercase">
                            Day {day.dayNumber}
                          </span>
                          <span className="text-[9px] text-neutral-400 font-bold uppercase">{day.attraction.category}</span>
                        </div>
                        <h4 className="text-sm font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                          {day.attraction.name}
                        </h4>
                        <p className="text-xs text-neutral-500 line-clamp-2">
                          {day.attraction.description}
                        </p>
                        <div className="flex items-center justify-between text-[10px] font-bold text-neutral-500 pt-1 border-t border-neutral-50">
                          <span>₹{day.attraction.budget} / person</span>
                          <a 
                            href={`/attraction/${day.attraction.id}`}
                            className="text-primary-600 hover:text-primary-700 font-extrabold"
                          >
                            Details
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leaflet map display inside details layout */}
              <div className="md:col-span-5 h-[300px] md:h-[calc(100vh-16rem)] rounded-2xl overflow-hidden border border-neutral-200 shadow-sm z-10 bg-neutral-100">
                <MapContainer 
                  center={[20.5937, 78.9629]} 
                  zoom={5} 
                  className="w-full h-full"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  
                  {activeItinerary.attractions.map((day) => (
                    <Marker 
                      key={day.dayNumber} 
                      position={[day.attraction.latitude, day.attraction.longitude]}
                    >
                      <Popup>
                        <div className="text-xs space-y-1 p-0.5">
                          <span className="bg-primary-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                            Day {day.dayNumber}
                          </span>
                          <h4 className="font-bold text-neutral-900 text-sm mt-1 leading-tight">{day.attraction.name}</h4>
                          <p className="text-[10px] text-neutral-500">{day.attraction.category}</p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  {routePoints.length > 1 && (
                    <Polyline 
                      positions={routePoints} 
                      pathOptions={{ color: '#4f46e5', weight: 4, dashArray: '8, 8', lineCap: 'round' }} 
                    />
                  )}

                  <FocusRouteBounds points={routePoints} />
                </MapContainer>
              </div>

            </div>
          )}
        </div>
      )}
    </div>
  );
}
