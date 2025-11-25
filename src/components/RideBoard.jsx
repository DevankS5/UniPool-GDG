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
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">UniPool</h1>
          <div className="flex items-center gap-2">
             <button 
               onClick={() => {
                 localStorage.removeItem('unipool_rides');
                 window.location.reload();
               }}
               className="text-xs text-red-500 hover:text-red-700 mr-2"
             >
               Reset Demo
             </button>
             <span className="text-sm text-gray-500">S12345</span>
             <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">U</div>
          </div>
        </div>
        
        {/* Filter Chips */}
        <div className="max-w-md mx-auto px-4 pb-4 overflow-x-auto flex gap-2 no-scrollbar">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${filter === 'all' ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            All Rides
          </button>
          {destinations.map(d => (
            <button 
              key={d.id}
              onClick={() => setFilter(d.id)}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${filter === d.id ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-700'}`}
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
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-transform hover:scale-105"
      >
        <Plus size={24} />
      </button>

      {isModalOpen && <CreateRideModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default RideBoard;
