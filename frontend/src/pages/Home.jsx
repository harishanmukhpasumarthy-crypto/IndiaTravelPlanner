// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  TreePine, 
  Landmark, 
  Sparkles, 
  Mountain, 
  Waves, 
  Search, 
  ArrowRight, 
  MapPin, 
  Coins, 
  Clock, 
  Compass, 
  Shield, 
  Map 
} from 'lucide-react';

// Fallback featured data if backend is offline or not seeded
const FALLBACK_FEATURED = [
  {
    id: 1,
    name: "Hampi Ruins",
    description: "A UNESCO World Heritage Site featuring the ruins of the medieval Vijayanagara Empire. Marvel at the stone chariot, Virupaksha temple, and ancient bazaars.",
    category: "Historical",
    budget: 1200,
    imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=800&q=80",
    bestTime: "Oct - Mar",
    state: { name: "Karnataka" }
  },
  {
    id: 2,
    name: "Munnar Tea Hills",
    description: "A scenic hill station situated at the confluence of three mountain streams, famous for its sprawling, velvety tea plantations.",
    category: "Nature",
    budget: 3000,
    imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
    bestTime: "Sep - May",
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
    state: { name: "Goa" }
  }
];

const CATEGORIES = [
  { name: 'Nature', icon: TreePine, color: 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:border-emerald-300', desc: 'Misty hills & valleys' },
  { name: 'Historical', icon: Landmark, color: 'bg-amber-50 text-amber-600 border-amber-100 hover:border-amber-300', desc: 'Ancient ruins & forts' },
  { name: 'Spiritual', icon: Sparkles, color: 'bg-purple-50 text-purple-600 border-purple-100 hover:border-purple-300', desc: 'Temples & shrines' },
  { name: 'Adventure', icon: Mountain, color: 'bg-rose-50 text-rose-600 border-rose-100 hover:border-rose-300', desc: 'Treks & water sports' },
  { name: 'Beach', icon: Waves, color: 'bg-blue-50 text-blue-600 border-blue-100 hover:border-blue-300', desc: 'Golden coastal shores' },
];

const VALUE_PROPS = [
  {
    icon: Compass,
    title: "Vast Destination Directory",
    desc: "Browse through hand-selected attractions spanning historical sites, beaches, and nature reserves across 8 major Indian states."
  },
  {
    icon: Map,
    title: "Interactive Geographical Maps",
    desc: "Visualize tourist spots on an interactive OpenStreetMap. Filter coordinates and open detailed pages with single clicks."
  },
  {
    icon: Sparkles,
    title: "Instant Itinerary Engine",
    desc: "Enter your budget, length of stay, and interests to receive structured, daily itineraries instantly, without any AI delays."
  }
];

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch featured attractions from API, fallback to local data if server offline
  useEffect(() => {
    api.get('/api/attractions/featured')
      .then((res) => {
        setFeatured(res.data.length > 0 ? res.data : FALLBACK_FEATURED);
        setLoading(false);
      })
      .catch(() => {
        setFeatured(FALLBACK_FEATURED);
        setLoading(false);
      });
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <div className="space-y-16 pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary-700 to-primary-800 text-white py-20 px-6 sm:px-12 text-center shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent)] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <span className="px-4 py-1.5 bg-primary-600/50 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider text-primary-200 border border-primary-500/30">
            ✈️ Discover India's Magic
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Plan Your Perfect Indian Getaway
          </h1>
          <p className="text-lg sm:text-xl text-primary-100 max-w-2xl mx-auto font-light">
            Discover destinations, explore India, and generate custom, budget-friendly travel itineraries instantly.
          </p>

          {/* Quick Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-lg mx-auto bg-white p-2 rounded-2xl flex items-center shadow-lg gap-2 mt-8">
            <div className="flex items-center flex-grow pl-3 gap-2">
              <Search className="h-5 w-5 text-neutral-400 flex-shrink-0" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Hampi, Munnar, Goa..."
                className="w-full text-neutral-800 placeholder-neutral-400 focus:outline-none text-sm bg-transparent"
              />
            </div>
            <button 
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-1.5 transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-extrabold text-neutral-900">Explore by Interest</h2>
          <p className="text-neutral-500 mt-2">Filter destinations based on the vibe and activities you enjoy the most.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.name}
                onClick={() => navigate(`/explore?category=${cat.name}`)}
                className={`cursor-pointer border p-6 rounded-2xl flex flex-col items-center text-center transition-all hover:-translate-y-1 hover:shadow-md ${cat.color}`}
              >
                <div className="p-3 bg-white rounded-xl shadow-sm mb-3">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-neutral-900 text-sm md:text-base">{cat.name}</h3>
                <p className="text-xs text-neutral-500 mt-1 hidden sm:block">{cat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED DESTINATIONS */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-neutral-900">Featured Destinations</h2>
            <p className="text-neutral-500 mt-1">Hand-picked top locations across India with estimated budget profiles.</p>
          </div>
          <button 
            onClick={() => navigate('/explore')} 
            className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 group"
          >
            See all attractions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-neutral-200 h-96 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((attr) => (
              <div 
                key={attr.id}
                className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group"
              >
                {/* Image & Category Tag */}
                <div className="relative h-48 bg-neutral-100 overflow-hidden">
                  <img 
                    src={attr.imageUrl} 
                    alt={attr.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-neutral-800 shadow-sm">
                    {attr.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center gap-1 text-xs font-medium text-neutral-500 mb-2">
                    <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                    <span>{attr.state?.name || 'India'}</span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 group-hover:text-primary-600 transition-colors mb-2">
                    {attr.name}
                  </h3>
                  <p className="text-sm text-neutral-600 line-clamp-3 mb-4">
                    {attr.description}
                  </p>

                  {/* Pricing/Meta Info */}
                  <div className="mt-auto border-t border-neutral-100 pt-4 flex items-center justify-between text-xs font-medium text-neutral-500">
                    <div className="flex items-center gap-1">
                      <Coins className="h-4 w-4 text-neutral-400" />
                      <span>~₹{attr.budget} / person</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-neutral-400" />
                      <span>{attr.bestTime}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => navigate(`/attraction/${attr.id}`)}
                    className="mt-4 w-full py-2 bg-neutral-50 hover:bg-primary-50 hover:text-primary-600 text-neutral-700 font-semibold text-sm rounded-xl border border-neutral-200 hover:border-primary-200 transition-all"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. WHY USE US SECTION */}
      <section className="bg-neutral-100/60 rounded-3xl p-8 sm:p-12 border border-neutral-200/50 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-neutral-900">Why Use This Platform</h2>
          <p className="text-neutral-500">We make planning your Indian explorations simple, quick, and organized.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUE_PROPS.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-neutral-200/50 shadow-sm flex gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary-50 flex-shrink-0 flex items-center justify-center text-primary-600">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-lg text-neutral-900">{prop.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{prop.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. CALL TO ACTION (CTA) SECTION */}
      <section className="bg-gradient-to-br from-primary-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 text-center shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.1),transparent)] pointer-events-none" />
        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to Begin Your Journey?</h2>
          <p className="text-primary-100 font-light text-base sm:text-lg">
            Create a custom daily itinerary tailored specifically to your length of stay, selected state, interest preferences, and target budget.
          </p>
          <button 
            onClick={() => navigate('/planner')}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent-500 hover:bg-accent-600 text-white font-semibold rounded-2xl shadow-xl transition hover:-translate-y-0.5"
          >
            Create Travel Itinerary <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
