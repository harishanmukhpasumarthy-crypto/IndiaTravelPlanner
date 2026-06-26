// src/components/Footer.jsx
import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-primary-600" />
            <span className="text-lg font-bold text-neutral-900 tracking-tight font-display">
              Explore<span className="text-primary-600">India</span>
            </span>
          </div>
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} ExploreIndia Travel Planner. All rights reserved.
          </p>
          <div className="text-sm text-neutral-500">
            Discover destinations, plan itineraries, and explore the beauty of India.
          </div>
        </div>
      </div>
    </footer>
  );
}
