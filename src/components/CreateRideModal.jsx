import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useRideStore } from '../context/RideContext';

const CreateRideModal = ({ onClose }) => {
  const { createRide, destinations } = useRideStore();
  const [destinationId, setDestinationId] = useState(destinations[0].id);
  const [time, setTime] = useState('');
  const [vehicleType, setVehicleType] = useState('auto');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!time) return;
    
    // Combine today's date with selected time
    const today = new Date();
    const [hours, minutes] = time.split(':');
    const rideTime = new Date(today.setHours(hours, minutes));
    
    createRide(destinationId, rideTime.toISOString(), vehicleType);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500">
          <X size={24} />
        </button>
        
        <h2 className="text-2xl font-bold mb-6">Post a Ride</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
            <select 
              value={destinationId}
              onChange={(e) => setDestinationId(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
            >
              {destinations.map(d => (
                <option key={d.id} value={d.id}>{d.name} (Est. ₹{d.price})</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Departure Time</label>
            <input 
              type="time" 
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="vehicle" 
                  value="auto" 
                  checked={vehicleType === 'auto'}
                  onChange={(e) => setVehicleType(e.target.value)}
                />
                <span>Auto (3 Seats)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="vehicle" 
                  value="cab" 
                  checked={vehicleType === 'cab'}
                  onChange={(e) => setVehicleType(e.target.value)}
                />
                <span>Cab (4 Seats)</span>
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
          >
            Create Lobby
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRideModal;
