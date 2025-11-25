import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { useRideStore } from '../context/RideContext';
import RideCard from './RideCard';
import CreateRideModal from './CreateRideModal';

const RideBoard = () => {
  const { rides, destinations } = useRideStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const filteredRides = rides.filter(ride => {
    if (filter === 'all') return true;
    return ride.destination.id === filter;
  }).sort((a, b) => new Date(a.time) - new Date(b.time));

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg sticky top-0 z-10 text-white">
        <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1.5 rounded-lg">
              <span className="text-blue-700 font-black text-xl tracking-tighter">UP</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">UniPool</h1>
          </div>
          <div className="flex items-center gap-3">
             <button 
               onClick={() => {
                 if(confirm('Reset all data?')) {
                    localStorage.removeItem('unipool_rides');
                    window.location.reload();
                 }
               }}
               className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded text-white transition-colors"
             >
               Reset
             </button>
             <div className="flex items-center gap-2 bg-blue-900/30 px-3 py-1 rounded-full border border-blue-400/30">
                <span className="text-xs font-medium text-blue-100">S12345</span>
                <div className="w-6 h-6 bg-white text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">U</div>
             </div>
          </div>
        </div>
        
        {/* Filter Chips */}
        <div className="max-w-md mx-auto px-4 pb-4 overflow-x-auto flex gap-2 no-scrollbar">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${filter === 'all' ? 'bg-white text-blue-700 shadow-md' : 'bg-blue-700/50 text-blue-100 hover:bg-blue-700'}`}
          >
            All Rides
          </button>
          {destinations.map(d => (
            <button 
              key={d.id}
              onClick={() => setFilter(d.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${filter === d.id ? 'bg-white text-blue-700 shadow-md' : 'bg-blue-700/50 text-blue-100 hover:bg-blue-700'}`}
            >
              To {d.name}
            </button>
          ))}
        </div>
      </header>

      {/* Active Lobbies */}
      <main className="max-w-md mx-auto px-4 py-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
            <Filter size={18} /> Active Lobbies
        </h2>
        
        {filteredRides.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
                <p>No active rides found.</p>
                <p className="text-sm">Be the first to start one!</p>
            </div>
        ) : (
            filteredRides.map(ride => (
            <RideCard key={ride.id} ride={ride} />
            ))
        )}
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all z-20 flex items-center justify-center"
      >
        <Plus size={28} />
      </button>

      {isModalOpen && <CreateRideModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default RideBoard;
