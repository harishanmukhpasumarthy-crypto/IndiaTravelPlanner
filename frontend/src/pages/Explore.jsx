// src/pages/Explore.jsx
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  Search, 
  MapPin, 
  Coins, 
  Clock, 
  Compass, 
  SlidersHorizontal,
  X,
  Map as MapIcon
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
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

// Custom component to handle dynamic zoom and pan transitions when filters change
function ChangeMapBounds({ attractions }) {
  const map = useMap();

  useEffect(() => {
    if (attractions.length === 0) return;

    const points = attractions.map(attr => [attr.latitude, attr.longitude]);
    
    if (points.length === 1) {
      // Focus closely if only one result
      map.setView(points[0], 10, { animate: true });
    } else {
      // Calculate bounding box enclosing all coordinates
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12, animate: true });
    }
  }, [attractions, map]);

  return null;
}

const CATEGORIES = ['All', 'Nature', 'Historical', 'Spiritual', 'Adventure', 'Beach'];

// Fallback states if backend is offline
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

// Fallback attractions representing various states and categories
const FALLBACK_ATTRACTIONS = [
  {
    id: 1,
    name: "Hampi Ruins",
    description: "A UNESCO World Heritage Site featuring the ruins of the medieval Vijayanagara Empire. Marvel at the stone chariot, Virupaksha temple, and ancient ruins.",
    category: "Historical",
    budget: 1200,
    imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=800&q=80",
    bestTime: "Oct - Mar",
    stateId: 1,
    state: { name: "Karnataka" }
  },
  {
    id: 2,
    name: "Munnar Tea Hills",
    description: "A scenic hill station situated at the confluence of three mountain streams, famous for its sprawling, velvety tea plantations and mist.",
    category: "Nature",
    budget: 3000,
    imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
    bestTime: "Sep - May",
    stateId: 2,
    state: { name: "Kerala" }
  },
  {
    id: 3,
    name: "Baga & Calangute Beaches",
    description: "The heartbeat of North Goa, offering massive stretches of sand, water sports, beach shacks, and active nightlife options.",
    category: "Beach",
    budget: 2500,
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    bestTime: "Nov - Feb",
    stateId: 6,
    state: { name: "Goa" }
  },
  {
    id: 4,
    name: "Meenakshi Amman Temple",
    description: "An ancient, architectural masterpiece in Madurai with 14 towering gopurams decorated in thousands of colorful stone figures.",
    category: "Spiritual",
    budget: 1000,
    imageUrl: "https://images.unsplash.com/photo-1609137144814-722a45d0bb06?auto=format&fit=crop&w=800&q=80",
    bestTime: "Oct - Mar",
    stateId: 3,
    state: { name: "Tamil Nadu" }
  },
  {
    id: 5,
    name: "Gandikota Grand Canyon",
    description: "Known as the Grand Canyon of India, Gandikota features a magnificent gorge formed by the Pennar River cutting through Erramala hills.",
    category: "Adventure",
    budget: 1800,
    imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
    bestTime: "Oct - Mar",
    stateId: 4,
    state: { name: "Andhra Pradesh" }
  },
  {
    id: 6,
    name: "Charminar",
    description: "The global icon of Hyderabad, constructed in 1591 by Muhammad Quli Qutb Shah. Features beautiful minarets and a buzzing market bazaar.",
    category: "Historical",
    budget: 500,
    imageUrl: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=800&q=80",
    bestTime: "Oct - Mar",
    stateId: 5,
    state: { name: "Telangana" }
  },
  {
    id: 7,
    name: "Amber Palace",
    description: "A majestic fort located on a hill in Amer, featuring artistic Hindu elements, built of yellow and pink sandstone and white marble.",
    category: "Historical",
    budget: 1200,
    imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    bestTime: "Oct - Mar",
    stateId: 7,
    state: { name: "Rajasthan" }
  },
  {
    id: 8,
    name: "Lonavala-Khandala Valley",
    description: "Popular mist-draped hill twin towns close to Mumbai, famous for beautiful viewpoints, Bhaja caves, and sweet chikki candies.",
    category: "Nature",
    budget: 2800,
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    bestTime: "Jul - Oct",
    stateId: 8,
    state: { name: "Maharashtra" }
  }
];

export default function Explore() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Extract filters from URL query parameters
  const categoryParam = searchParams.get('category') || 'All';
  const stateIdParam = searchParams.get('stateId') || '';
  const searchParam = searchParams.get('search') || '';

  // Input states synchronized with URL query params
  const [searchInput, setSearchInput] = useState(searchParam);
  const [states, setStates] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync search input if URL changes externally
  useEffect(() => {
    setSearchInput(searchParam);
  }, [searchParam]);

  // Fetch states listing for the filter dropdown
  useEffect(() => {
    api.get('/api/states')
      .then((res) => {
        setStates(res.data.length > 0 ? res.data : FALLBACK_STATES);
      })
      .catch(() => {
        setStates(FALLBACK_STATES);
      });
  }, []);

  // Fetch filtered attractions from API
  useEffect(() => {
    setLoading(true);
    const params = {};
    if (categoryParam !== 'All') params.category = categoryParam;
    if (stateIdParam) params.stateId = stateIdParam;
    if (searchParam) params.search = searchParam;

    api.get('/api/attractions', { params })
      .then((res) => {
        setAttractions(res.data.length > 0 ? res.data : getFilteredFallback());
        setLoading(false);
      })
      .catch(() => {
        setAttractions(getFilteredFallback());
        setLoading(false);
      });
  }, [categoryParam, stateIdParam, searchParam]);

  // Client-side fallback filter logic
  const getFilteredFallback = () => {
    return FALLBACK_ATTRACTIONS.filter((attr) => {
      const matchesCategory = categoryParam === 'All' || attr.category === categoryParam;
      const matchesState = !stateIdParam || attr.stateId === parseInt(stateIdParam);
      const matchesSearch = !searchParam || 
        attr.name.toLowerCase().includes(searchParam.toLowerCase()) ||
        attr.description.toLowerCase().includes(searchParam.toLowerCase());
      return matchesCategory && matchesState && matchesSearch;
    });
  };

  // Update URL parameters helper
  const updateParams = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParams('search', searchInput);
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const isFiltered = categoryParam !== 'All' || stateIdParam || searchParam;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-200 pb-4">
        <div>
          <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Explore Destinations</h1>
          <p className="text-neutral-500 mt-1">Browse, search, and discover places to visit across India.</p>
        </div>
        
        {isFiltered && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 bg-neutral-200 text-neutral-700 hover:bg-neutral-300 rounded-lg transition"
          >
            <X className="h-3.5 w-3.5" /> Clear Filters
          </button>
        )}
      </div>

      {/* Main Explore Layout: Split Screen Grid for future Map Integration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Filter and List Pane */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Filter Container */}
          <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-neutral-800 font-bold border-b border-neutral-100 pb-2">
              <SlidersHorizontal className="h-4 w-4 text-neutral-500" />
              <span>Filters</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Search Field */}
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <div className="flex-grow bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary-100 focus-within:border-primary-500">
                  <Search className="h-4 w-4 text-neutral-400" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search name or description..."
                    className="w-full text-sm bg-transparent outline-none placeholder-neutral-400 text-neutral-800"
                  />
                </div>
                <button type="submit" className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-semibold transition">
                  Go
                </button>
              </form>

              {/* State Filter */}
              <select
                value={stateIdParam}
                onChange={(e) => updateParams('stateId', e.target.value)}
                className="bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 text-sm text-neutral-700 outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500"
              >
                <option value="">All States</option>
                {states.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} {st._count ? `(${st._count.attractions})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Categories Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => updateParams('category', cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
                    categoryParam === cat
                      ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                      : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Attractions Card List */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white rounded-2xl border border-neutral-200 h-44 animate-pulse" />
              ))}
            </div>
          ) : attractions.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
              <Compass className="h-12 w-12 text-neutral-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-neutral-800">No attractions found</h3>
              <p className="text-neutral-500 mt-1 text-sm">
                Try modifying your search text, shifting categories, or selecting a different state.
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-2 bg-primary-50 text-primary-600 hover:bg-primary-100 rounded-xl font-semibold text-xs transition"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider pl-1">
                Showing {attractions.length} attraction{attractions.length > 1 ? 's' : ''}
              </div>
              
              {attractions.map((attr) => (
                <div
                  key={attr.id}
                  className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col md:flex-row group"
                >
                  {/* Card Thumbnail */}
                  <div className="relative w-full md:w-48 h-40 bg-neutral-100 flex-shrink-0 overflow-hidden">
                    <img
                      src={attr.imageUrl}
                      alt={attr.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-bold text-neutral-800 shadow-sm">
                      {attr.category}
                    </span>
                  </div>

                  {/* Card Main Info */}
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-400 mb-1">
                        <MapPin className="h-3 w-3" />
                        <span>{attr.state?.name || 'India'}</span>
                      </div>
                      <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors mb-1.5">
                        {attr.name}
                      </h3>
                      <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                        {attr.description}
                      </p>
                    </div>

                    {/* Metadata Footer */}
                    <div className="border-t border-neutral-100 pt-3 mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs font-semibold text-neutral-500">
                        <div className="flex items-center gap-1">
                          <Coins className="h-3.5 w-3.5 text-neutral-400" />
                          <span>~₹{attr.budget}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-neutral-400" />
                          <span>{attr.bestTime}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => navigate(`/attraction/${attr.id}`)}
                        className="px-3.5 py-1.5 bg-neutral-50 hover:bg-primary-50 text-neutral-700 hover:text-primary-600 border border-neutral-200 hover:border-primary-200 rounded-xl text-xs font-bold transition"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Interactive Leaflet Map */}
        <div className="lg:col-span-5 h-[350px] lg:h-[calc(100vh-12rem)] lg:sticky lg:top-24 rounded-2xl overflow-hidden border border-neutral-200 shadow-sm z-10">
          <MapContainer 
            center={[20.5937, 78.9629]} 
            zoom={5} 
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {attractions.map((attr) => (
              <Marker key={attr.id} position={[attr.latitude, attr.longitude]}>
                <Popup>
                  <div className="text-xs space-y-1.5 p-0.5">
                    <h4 className="font-bold text-neutral-900 text-sm leading-tight">{attr.name}</h4>
                    <p className="text-[11px] text-neutral-500 font-medium">{attr.category} • {attr.state?.name}</p>
                    <div className="flex items-center justify-between border-t border-neutral-100 pt-2 mt-2">
                      <span className="font-bold text-neutral-800">~₹{attr.budget}</span>
                      <button
                        onClick={() => navigate(`/attraction/${attr.id}`)}
                        className="px-2.5 py-1 bg-primary-600 hover:bg-primary-700 text-white text-[10px] font-bold rounded-lg transition"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
            <ChangeMapBounds attractions={attractions} />
          </MapContainer>
        </div>

      </div>
    </div>
  );
}
