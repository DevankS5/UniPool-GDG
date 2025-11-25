import React, { useState } from 'react';
import { User, Clock, MapPin, AlertTriangle, MessageCircle, Map, CheckCircle, XCircle } from 'lucide-react';
import { useRideStore } from '../context/RideContext';
import ChatModal from './ChatModal';

const RideCard = ({ ride }) => {
  const { user, joinRide, leaveRide, deleteRide, completeRide } = useRideStore();
  const { destination, time, currentRiders, maxSeats, status, vehicleType, messages, creator } = ride;
  const [isChatOpen, setIsChatOpen] = useState(false);

  const isJoined = currentRiders.some(r => r.studentID === user.studentID);
  const isCreator = creator.studentID === user.studentID;
  const seatsLeft = maxSeats - currentRiders.length;
  
  // Cost Logic (Phase 3)
  const costPerPerson = Math.round(destination.price / currentRiders.length);

  // Visual Logic (Phase 2)
  const getTimeStatus = () => {
    const now = new Date();
    const rideTime = new Date(time);
    const diffMins = (rideTime - now) / 60000;
    return diffMins < 5 && diffMins > 0;
  };

  const isDepartingSoon = getTimeStatus();

  let borderClass = 'border-gray-200';
  if (status === 'FULL') borderClass = 'border-red-500';
  else if (isDepartingSoon) borderClass = 'border-yellow-500';
  else borderClass = 'border-green-500';

  if (status === 'FULL' && isJoined) {
      return (
          <div className={`bg-white p-4 rounded-lg shadow-md border-2 ${borderClass} mb-4`}>
              <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg text-gray-800">Meetup Pass</h3>
                  <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">FULL</span>
              </div>
              <div className="text-center py-4">
                  <p className="text-xl font-bold text-green-600 mb-2">Meet at Main Gate</p>
                  <div className="bg-gray-50 p-3 rounded text-left mb-3">
                      <p className="text-sm text-gray-500 mb-1">Riders:</p>
                      {currentRiders.map(r => (
                          <div key={r.studentID} className="flex items-center gap-2 text-sm">
                              <User size={14} /> {r.name} {r.studentID === creator.studentID && <span className="text-xs text-blue-500">(Host)</span>}
                          </div>
                      ))}
                  </div>
                  <div className="flex gap-2 mb-2">
                      <button className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 font-bold text-sm">
                          SOS
                      </button>
                      <button className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 font-bold text-sm">
                          Share
                      </button>
                  </div>
                  
                  {isCreator ? (
                    <div className="flex gap-2 mt-4">
                      <button 
                        onClick={() => deleteRide(ride.id)}
                        className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 flex items-center justify-center gap-1"
                      >
                        <XCircle size={16} /> Cancel
                      </button>
                      <button 
                        onClick={() => completeRide(ride.id)}
                        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-1"
                      >
                        <CheckCircle size={16} /> Complete
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => leaveRide(ride.id)}
                      className="w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-700 mt-2"
                    >
                        Leave Ride
                    </button>
                  )}
              </div>
          </div>
      )
  }

  return (
    <div className={`bg-white p-4 rounded-lg shadow-md border-l-4 ${borderClass} mb-4 relative`}>
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="flex items-center gap-1 text-gray-500 text-xs mb-1">
            <Clock size={12} />
            {new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            {isDepartingSoon && <span className="text-yellow-600 font-bold ml-2 flex items-center gap-1"><AlertTriangle size={10}/> Departing Soon</span>}
          </div>
          <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
            <MapPin size={16} className="text-blue-500" />
            {destination.name}
          </h3>
        </div>
        <div className="text-right">
          <span className="block text-2xl font-bold text-gray-800">₹{costPerPerson}</span>
          <span className="text-xs text-gray-500">per person</span>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: maxSeats }).map((_, i) => (
          <div 
            key={i} 
            className={`h-2 flex-1 rounded-full ${i < currentRiders.length ? 'bg-blue-500' : 'bg-gray-200'}`}
          />
        ))}
        <span className="text-xs text-gray-500 ml-2">{currentRiders.length}/{maxSeats}</span>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex -space-x-2">
            {currentRiders.map((r, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600" title={r.name}>
                    {r.name[0]}
                </div>
            ))}
        </div>
        
        <div className="flex gap-2">
          {isJoined && (
            <button 
              onClick={() => setIsChatOpen(true)}
              className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 relative"
              title="Chat"
            >
              <MessageCircle size={20} />
              {messages && messages.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {messages.length}
                </span>
              )}
            </button>
          )}

          <a 
            href={destination.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200"
            title="View on Map"
          >
            <Map size={20} />
          </a>

          {isJoined ? (
               <button 
               onClick={() => leaveRide(ride.id)}
               className="bg-red-100 text-red-600 px-4 py-2 rounded font-medium hover:bg-red-200 transition-colors"
             >
               Leave
             </button>
          ) : isCreator ? (
            <button 
              onClick={() => deleteRide(ride.id)}
              className="bg-red-100 text-red-600 px-4 py-2 rounded font-medium hover:bg-red-200 transition-colors flex items-center gap-1"
            >
              <XCircle size={16} /> Cancel
            </button>
          ) : (
              <button 
              onClick={() => joinRide(ride.id)}
              disabled={status === 'FULL'}
              className={`px-6 py-2 rounded font-medium transition-colors ${
                status === 'FULL' 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Join Ride
            </button>
          )}
        </div>
      </div>
      
      {isChatOpen && <ChatModal ride={ride} onClose={() => setIsChatOpen(false)} />}
    </div>
  );
};

export default RideCard;
