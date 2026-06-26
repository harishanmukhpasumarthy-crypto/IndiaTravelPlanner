// src/pages/Planner.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  MapPin, 
  Calendar, 
  Coins, 
  Sparkles, 
  ArrowRight, 
  Compass, 
  AlertCircle,
  HelpCircle,
  FolderHeart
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

// Fallback states if backend offline
const FALLBACK_STATES = [
  { id: 1, name: "Karnataka" },
  { id: 2, name: "Kerala" },
  { id: 3, name: "Tamil Nadu" },
  { id: 4, name: "Andhra Pradesh" },
  { id: 5, name: "Telangana" },
  { id: 6, name: "Goa" },
  { id: 7, name: "Rajasthan" },
  { id: 8, name: "Maharashtra" }
];

// Fallback attractions for local itinerary engine
const FALLBACK_ATTRACTIONS = [
  { id: 1, name: "Hampi Ruins", category: "Historical", budget: 1200, latitude: 15.3350, longitude: 76.4600, imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=800&q=80", bestTime: "Oct - Mar", stateId: 1, state: { name: "Karnataka" } },
  { id: 2, name: "Munnar Tea Hills", category: "Nature", budget: 3000, latitude: 10.0889, longitude: 77.0595, imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80", bestTime: "Sep - May", stateId: 2, state: { name: "Kerala" } },
  { id: 3, name: "Baga Beach", category: "Beach", budget: 2500, latitude: 15.5539, longitude: 73.7550, imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", bestTime: "Nov - Feb", stateId: 6, state: { name: "Goa" } },
  { id: 4, name: "Meenakshi Amman Temple", category: "Spiritual", budget: 1000, latitude: 9.9195, longitude: 78.1193, imageUrl: "https://images.unsplash.com/photo-1609137144814-722a45d0bb06?auto=format&fit=crop&w=800&q=80", bestTime: "Oct - Mar", stateId: 3, state: { name: "Tamil Nadu" } },
  { id: 5, name: "Gandikota Grand Canyon", category: "Adventure", budget: 1800, latitude: 14.8123, longitude: 78.2863, imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80", bestTime: "Oct - Mar", stateId: 4, state: { name: "Andhra Pradesh" } },
  { id: 6, name: "Charminar", category: "Historical", budget: 500, latitude: 17.3616, longitude: 78.4747, imageUrl: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=800&q=80", bestTime: "Oct - Mar", stateId: 5, state: { name: "Telangana" } },
  { id: 7, name: "Amber Palace", category: "Historical", budget: 1200, latitude: 26.9854, longitude: 75.8513, imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80", bestTime: "Oct - Mar", stateId: 7, state: { name: "Rajasthan" } },
  { id: 8, name: "Lonavala-Khandala Valley", category: "Nature", budget: 2800, latitude: 18.7541, longitude: 73.4024, imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80", bestTime: "Jul - Oct", stateId: 8, state: { name: "Maharashtra" } }
];

const CATEGORIES = ['Nature', 'Historical', 'Spiritual', 'Adventure', 'Beach'];

// Helper to fit map bounds to route line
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

export default function Planner() {
  const navigate = useNavigate();

  // Form input states
  const [selectedState, setSelectedState] = useState('');
  const [budget, setBudget] = useState('15000');
  const [days, setDays] = useState('3');
  const [selectedCategory, setSelectedCategory] = useState('Nature');

  // Response states
  const [states, setStates] = useState([]);
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [saveStatus, setSaveStatus] = useState('');

  // Fetch states list for selector on mount
  useEffect(() => {
    api.get('/api/states')
      .then((res) => {
        setStates(res.data.length > 0 ? res.data : FALLBACK_STATES);
      })
      .catch(() => {
        setStates(FALLBACK_STATES);
      });
  }, []);

  const handleGenerateSubmit = (e) => {
    e.preventDefault();
    if (!selectedState) {
      setError("Please select a target State.");
      return;
    }
    setLoading(true);
    setError(null);
    setItinerary(null);
    setSaveStatus('');

    const payload = {
      stateId: parseInt(selectedState),
      budget: parseFloat(budget),
      days: parseInt(days),
      category: selectedCategory
    };

    api.post('/api/planner/generate', payload)
      .then((res) => {
        setItinerary(res.data);
        setLoading(false);
      })
      .catch(() => {
        // Run offline fallback generation if API request fails
        generateLocalItinerary(payload);
      });
  };

  // Offline itinerary fallback engine
  const generateLocalItinerary = (payload) => {
    const { stateId, budget, days, category } = payload;
    
    // Filter by state first
    const pool = FALLBACK_ATTRACTIONS.filter(a => a.stateId === stateId);
    
    if (pool.length === 0) {
      setError("No fallback attractions found for this state.");
      setLoading(false);
      return;
    }

    // Rank: selected category first, sorted by budget ascending
    const preferred = pool.filter(a => a.category === category).sort((a,b) => a.budget - b.budget);
    const secondary = pool.filter(a => a.category !== category).sort((a,b) => a.budget - b.budget);
    const combined = [...preferred, ...secondary];

    // Pick top matching count
    const selected = combined.slice(0, days);
    const dayStructure = selected.map((attr, idx) => ({
      dayNumber: idx + 1,
      attraction: attr
    }));

    const totalCost = selected.reduce((sum, a) => sum + a.budget, 0);
    const matchedStateName = states.find(s => s.id === stateId)?.name || 'State';

    setItinerary({
      title: `Custom Trip to ${matchedStateName}`,
      days: days,
      budget: budget,
      estimatedCost: totalCost,
      itineraryDays: dayStructure
    });
    setLoading(false);
  };

    // Save Itinerary (Phase 8)
  const handleSaveItinerary = () => {
    if (!itinerary) return;
    setSaveStatus('Saving itinerary...');
    
    // Wire payload using structured daily items
    const payload = {
      title: itinerary.title,
      days: itinerary.days,
      budget: itinerary.budget,
      items: itinerary.itineraryDays.map(d => ({
        attractionId: d.attraction.id,
        dayNumber: d.dayNumber
      }))
    };

    api.post('/api/itineraries', payload)
      .then(() => {
        setSaveStatus('success');
      })
      .catch((err) => {
        console.error(err);
        setSaveStatus('error');
      });
  };

  // Extract map route lines connecting coordinates in order
  const routePoints = itinerary
    ? itinerary.itineraryDays.map(d => [d.attraction.latitude, d.attraction.longitude])
    : [];

  const isOverBudget = itinerary && itinerary.estimatedCost > itinerary.budget;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-neutral-200 pb-4">
        <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Trip Planner</h1>
        <p className="text-neutral-500 mt-1">Generate customized day-by-day itineraries matching your budget and interests.</p>
      </div>

      {/* Main Grid: Inputs and Timeline on Left, Map Canvas on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Input Form & Result Timeline */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Preference Input Card */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2 border-b border-neutral-100 pb-2">
              <Sparkles className="h-5 w-5 text-primary-500" />
              <span>Itinerary Preferences</span>
            </h2>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleGenerateSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Select State */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider pl-1">Destination State</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2.5 text-sm text-neutral-700 outline-none focus:ring-2 focus:ring-primary-100"
                >
                  <option value="">Select State</option>
                  {states.map((st) => (
                    <option key={st.id} value={st.id}>{st.name}</option>
                  ))}
                </select>
              </div>

              {/* Select Duration */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider pl-1">Duration (Days)</label>
                <select
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2.5 text-sm text-neutral-700 outline-none focus:ring-2 focus:ring-primary-100"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map(d => (
                    <option key={d} value={d}>{d} Day{d > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              {/* Target Budget */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider pl-1">Target Budget (INR)</label>
                <input 
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. 15000"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2.5 text-sm text-neutral-700 outline-none focus:ring-2 focus:ring-primary-100"
                />
              </div>

              {/* Interest Category */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider pl-1">Primary Interest</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2.5 text-sm text-neutral-700 outline-none focus:ring-2 focus:ring-primary-100"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-neutral-300 text-white font-semibold rounded-xl shadow-md transition flex items-center justify-center gap-1.5"
                >
                  {loading ? 'Compiling Schedule...' : 'Generate Itinerary'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Results Schedule List */}
          {itinerary && (
            <div className="space-y-6">
              
              {/* Trip Budget Audit Overview Banner */}
              <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm ${
                isOverBudget 
                  ? 'bg-amber-50 border-amber-200 text-amber-900' 
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}>
                <div className="space-y-1">
                  <h3 className="font-bold text-lg">{itinerary.title}</h3>
                  <p className="text-xs opacity-90 leading-normal">
                    Days: <strong>{itinerary.days}</strong> • Target: <strong>₹{itinerary.budget}</strong> • Estimated Cost: <strong>₹{itinerary.estimatedCost}</strong>
                  </p>
                </div>
                
                {isOverBudget && (
                  <div className="bg-amber-100 text-amber-800 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-amber-200 flex items-center gap-1.5 uppercase">
                    <AlertCircle className="h-3.5 w-3.5" /> Budget Exceeded
                  </div>
                )}
              </div>

              {/* Save Plan Panel */}
              <div className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm flex justify-between items-center">
                <span className="text-xs text-neutral-500 font-medium pl-1">Love this plan? Save it to access later.</span>
                <button
                  onClick={handleSaveItinerary}
                  disabled={saveStatus === 'Saving itinerary...' || saveStatus === 'success'}
                  className="px-4 py-2 bg-accent-500 hover:bg-accent-600 disabled:bg-neutral-300 text-white text-xs font-bold rounded-xl transition shadow flex items-center gap-1.5"
                >
                  <FolderHeart className="h-4 w-4" />
                  {saveStatus === 'success' ? 'Saved Successfully' : saveStatus === 'error' ? 'Error Saving. Try Again.' : 'Save Itinerary'}
                </button>
              </div>

              {/* Daily Timeline Node Iteration */}
              <div className="space-y-4">
                {itinerary.itineraryDays.map((day) => (
                  <div key={day.dayNumber} className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm relative overflow-hidden flex flex-col sm:flex-row gap-5 group">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-500" />
                    
                    {/* Image */}
                    <div className="w-full sm:w-36 h-28 bg-neutral-100 rounded-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={day.attraction.imageUrl} 
                        alt={day.attraction.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>

                    {/* Meta Detail Info */}
                    <div className="flex-grow space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 bg-primary-50 text-primary-600 text-[10px] font-extrabold rounded-md uppercase tracking-wider">
                          Day {day.dayNumber}
                        </span>
                        <span className="text-[10px] text-neutral-400 font-semibold uppercase">{day.attraction.category}</span>
                      </div>
                      <h4 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                        {day.attraction.name}
                      </h4>
                      <p className="text-xs text-neutral-600 line-clamp-2">
                        {day.attraction.description}
                      </p>
                      
                      {/* Footer Cost Details */}
                      <div className="flex items-center gap-4 text-[11px] font-semibold text-neutral-500 pt-2 border-t border-neutral-50">
                        <div className="flex items-center gap-1">
                          <Coins className="h-3.5 w-3.5 text-neutral-400" />
                          <span>Budget: ~₹{day.attraction.budget}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                          <span>Season: {day.attraction.bestTime}</span>
                        </div>
                        <a 
                          href={`/attraction/${day.attraction.id}`}
                          className="ml-auto text-primary-600 hover:text-primary-700 flex items-center gap-0.5 text-xs font-bold"
                        >
                          View Details <ArrowRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}
        </div>

        {/* Right column: Interactive Itinerary Map Canvas */}
        <div className="lg:col-span-5 h-[350px] lg:h-[calc(100vh-12rem)] lg:sticky lg:top-24 rounded-2xl overflow-hidden border border-neutral-200 shadow-sm z-10 bg-neutral-100 flex flex-col">
          {itinerary ? (
            <MapContainer 
              center={[20.5937, 78.9629]} 
              zoom={5} 
              className="w-full h-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Pin Markers */}
              {itinerary.itineraryDays.map((day) => (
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

              {/* Draw Route Polyline connecting markers */}
              {routePoints.length > 1 && (
                <Polyline 
                  positions={routePoints} 
                  pathOptions={{ color: '#4f46e5', weight: 4, dashArray: '8, 8', lineCap: 'round' }} 
                />
              )}

              {/* Dynamic Bounds Zoom */}
              <FocusRouteBounds points={routePoints} />
            </MapContainer>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center p-6 text-center text-neutral-400">
              <Compass className="h-12 w-12 text-neutral-300 mb-3 animate-spin-slow" />
              <h3 className="font-bold text-neutral-700 text-sm">Itinerary Map View</h3>
              <p className="text-xs text-neutral-500 max-w-xs mt-1 leading-relaxed">
                Choose your location, budget boundaries, and interests on the left to display the sequential day markers here.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
