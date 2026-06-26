// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import AttractionDetails from './pages/AttractionDetails';
import Planner from './pages/Planner';
import SavedItineraries from './pages/SavedItineraries';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-neutral-50 text-neutral-800">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/attraction/:id" element={<AttractionDetails />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/saved" element={<SavedItineraries />} />
            
            {/* Fallback path redirects home or displays basic 404 */}
            <Route path="*" element={
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-neutral-800 mb-2">404 - Page Not Found</h2>
                <p className="text-neutral-600 mb-4">The page you are looking for does not exist.</p>
                <a href="/" className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition">Go Home</a>
              </div>
            } />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
