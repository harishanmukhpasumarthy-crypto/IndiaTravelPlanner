// src/pages/AttractionDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { 
  MapPin, 
  Coins, 
  Clock, 
  ArrowLeft, 
  Compass, 
  Calendar,
  Layers
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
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

// Fallback attractions mapping IDs to details if backend is offline
const FALLBACK_ATTRACTIONS = [
  {
    id: 1,
    name: "Hampi Ruins",
    description: "A UNESCO World Heritage Site featuring the ruins of the medieval Vijayanagara Empire. Marvel at the stone chariot, Virupaksha temple, and ancient ruins. Spread over 4,100 hectares, Hampi represents the zenith of South Indian Dravidian art and architecture under the Vijayanagara kings, nested on the banks of the Tungabhadra River.",
    category: "Historical",
    budget: 1200,
    latitude: 15.3350,
    longitude: 76.4600,
    imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Oct - Mar",
    state: { name: "Karnataka" }
  },
  {
    id: 2,
    name: "Munnar Tea Hills",
    description: "A scenic hill station situated at the confluence of three mountain streams, famous for its sprawling, velvety tea plantations and mist. Standing 1,600 meters above sea level, Munnar was once the summer resort of the British administration in South India. Known for its sprawling tea estates, winding lanes, and misty peaks.",
    category: "Nature",
    budget: 3000,
    latitude: 10.0889,
    longitude: 77.0595,
    imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Sep - May",
    state: { name: "Kerala" }
  },
  {
    id: 3,
    name: "Baga & Calangute Beaches",
    description: "The heartbeat of North Goa, offering massive stretches of sand, water sports, beach shacks, and active nightlife options. Bordered by the Arabian Sea, these beaches provide parasailing, banana boat rides, jet skiing, and a vibrant local flea market scene that keeps the coastlines buzzing all year.",
    category: "Beach",
    budget: 2500,
    latitude: 15.5539,
    longitude: 73.7550,
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Nov - Feb",
    state: { name: "Goa" }
  },
  {
    id: 4,
    name: "Meenakshi Amman Temple",
    description: "An ancient, architectural masterpiece in Madurai with 14 towering gopurams decorated in thousands of colorful stone figures. Centered around the deities Meenakshi (Parvati) and Sundareswarar (Shiva), this massive temple city represents the historical and spiritual epicentre of Tamil Nadu heritage.",
    category: "Spiritual",
    budget: 1000,
    latitude: 9.9195,
    longitude: 78.1193,
    imageUrl: "https://images.unsplash.com/photo-1609137144814-722a45d0bb06?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Oct - Mar",
    state: { name: "Tamil Nadu" }
  },
  {
    id: 5,
    name: "Gandikota Grand Canyon",
    description: "Known as the Grand Canyon of India, Gandikota features a magnificent gorge formed by the Pennar River cutting through Erramala hills. Located in Kadapa district, visitors can camp on the cliff edge, tour the 12th-century Gandikota fort ruins, and capture breathtaking panoramic gorge vistas.",
    category: "Adventure",
    budget: 1800,
    latitude: 14.8123,
    longitude: 78.2863,
    imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Oct - Mar",
    state: { name: "Andhra Pradesh" }
  },
  {
    id: 6,
    name: "Charminar",
    description: "The global icon of Hyderabad, constructed in 1591 by Muhammad Quli Qutb Shah. Features beautiful minarets and a buzzing market bazaar. This historic monument was built to commemorate the eradication of plague in the city and stands at the intersection of historic trade pathways.",
    category: "Historical",
    budget: 500,
    latitude: 17.3616,
    longitude: 78.4747,
    imageUrl: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Oct - Mar",
    state: { name: "Telangana" }
  },
  {
    id: 7,
    name: "Amber Palace",
    description: "A majestic fort located on a hill in Amer, featuring artistic Hindu elements, built of yellow and pink sandstone and white marble. Highlights include the gorgeous Sheesh Mahal (mirror palace), elephant rides, and sweeping views of Maota Lake.",
    category: "Historical",
    budget: 1200,
    latitude: 26.9854,
    longitude: 75.8513,
    imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Oct - Mar",
    state: { name: "Rajasthan" }
  },
  {
    id: 8,
    name: "Lonavala-Khandala Valley",
    description: "Popular mist-draped hill twin towns close to Mumbai, famous for beautiful viewpoints, Bhaja caves, and sweet chikki candies. Nested in the Sahyadri range, these getaways come alive during monsoons with cascades and mist valleys.",
    category: "Nature",
    budget: 2800,
    latitude: 18.7541,
    longitude: 73.4024,
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    bestTime: "Jul - Oct",
    state: { name: "Maharashtra" }
  }
];

export default function AttractionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [attraction, setAttraction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.get(`/api/attractions/${id}`)
      .then((res) => {
        setAttraction(res.data);
        setLoading(false);
      })
      .catch((err) => {
        // Fallback local lookup if server request fails
        const matched = FALLBACK_ATTRACTIONS.find(a => a.id === parseInt(id));
        if (matched) {
          setAttraction(matched);
        } else {
          setError(err.response?.data?.message || "Failed to load attraction details");
        }
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Compass className="h-10 w-10 text-primary-600 animate-spin" />
        <p className="text-neutral-500 font-medium">Fetching details...</p>
      </div>
    );
  }

  if (error || !attraction) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4 space-y-4">
        <div className="h-14 w-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto shadow-sm">
          <Clock className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-800">Attraction Not Found</h2>
        <p className="text-neutral-500 text-sm">
          {error || "The destination details could not be retrieved from the server."}
        </p>
        <button 
          onClick={() => navigate('/explore')}
          className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold text-sm transition shadow-md"
        >
          Return to Explore
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header Back Link */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-primary-600 transition group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to destinations</span>
        </button>
      </div>

      {/* Main Attraction Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: General Information & Metadata */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Visual Image Banner */}
          <div className="relative rounded-3xl overflow-hidden shadow-md h-72 sm:h-96 bg-neutral-100">
            <img 
              src={attraction.imageUrl} 
              alt={attraction.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white space-y-2">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-xs font-semibold uppercase tracking-wider border border-white/20">
                  {attraction.category}
                </span>
                <span className="px-3 py-1 bg-primary-600/80 backdrop-blur-md text-white rounded-full text-xs font-semibold border border-primary-500/20 flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {attraction.state?.name || 'India'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{attraction.name}</h1>
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-neutral-900 border-b border-neutral-100 pb-2 flex items-center gap-2">
              <Compass className="h-5 w-5 text-primary-500" />
              <span>About this destination</span>
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {attraction.description}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Cost Card */}
            <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center flex-shrink-0">
                <Coins className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">Estimated Budget</span>
                <span className="text-lg font-bold text-neutral-800 block">₹{attraction.budget} / person</span>
                <p className="text-[11px] text-neutral-500 leading-normal">Covers local entry fees, guiding, and basic transport transfers.</p>
              </div>
            </div>

            {/* Weather / Seasonality Card */}
            <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                <Calendar className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">Best Time to Visit</span>
                <span className="text-lg font-bold text-neutral-800 block">{attraction.bestTime}</span>
                <p className="text-[11px] text-neutral-500 leading-normal">Optimal weather windows for outdoor tours and clear skies.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Map Location Area */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2 border-b border-neutral-100 pb-2 pl-1">
              <Layers className="h-4.5 w-4.5 text-primary-500" />
              <span>Geographical Location</span>
            </h2>
            
            {/* Map Canvas */}
            <div className="h-72 sm:h-96 rounded-xl overflow-hidden border border-neutral-200 shadow-inner z-10">
              <MapContainer 
                center={[attraction.latitude, attraction.longitude]} 
                zoom={12} 
                className="w-full h-full"
                scrollWheelZoom={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[attraction.latitude, attraction.longitude]}>
                  <Popup>
                    <div className="text-xs font-bold text-neutral-900">{attraction.name}</div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
            
            {/* Latitude and Longitude Metadata */}
            <div className="flex justify-between text-xs font-semibold text-neutral-500 px-2 py-1 bg-neutral-50 rounded-lg border border-neutral-200/50">
              <span>Latitude: {attraction.latitude.toFixed(4)}</span>
              <span>Longitude: {attraction.longitude.toFixed(4)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
