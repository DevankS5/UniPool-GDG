import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const RideContext = createContext();

export const useRideStore = () => useContext(RideContext);

const MOCK_DESTINATIONS = [
  { id: 'metro', name: 'Metro Station', price: 100, mapLink: 'https://goo.gl/maps/example1' },
  { id: 'gate1', name: 'Gate 1', price: 50, mapLink: 'https://goo.gl/maps/example2' },
  { id: 'city_center', name: 'City Center', price: 200, mapLink: 'https://goo.gl/maps/example3' },
  { id: 'mall', name: 'Grand Mall', price: 150, mapLink: 'https://goo.gl/maps/example4' },
  { id: 'airport', name: 'Airport', price: 500, mapLink: 'https://goo.gl/maps/example5' },
];

const INITIAL_USER = {
  name: 'Student User',
  studentID: 'S12345',
  reputationScore: 4.8,
};

const MOCK_USERS = [
  { name: 'Rahul Sharma', studentID: 'S101', reputationScore: 4.5 },
  { name: 'Priya Patel', studentID: 'S102', reputationScore: 4.9 },
  { name: 'Amit Kumar', studentID: 'S103', reputationScore: 4.2 },
  { name: 'Sneha Gupta', studentID: 'S104', reputationScore: 4.7 },
  { name: 'Vikram Singh', studentID: 'S105', reputationScore: 4.6 },
];

const generateMockRides = () => {
  const now = new Date();
  
  return [
    {
      id: 'mock1',
      creator: MOCK_USERS[0],
      destination: MOCK_DESTINATIONS[0], // Metro
      time: new Date(now.getTime() + 15 * 60000).toISOString(), // +15 mins
      maxSeats: 3,
      currentRiders: [MOCK_USERS[0], MOCK_USERS[1]],
      status: 'OPEN',
      vehicleType: 'auto'
    },
    {
      id: 'mock2',
      creator: MOCK_USERS[2],
      destination: MOCK_DESTINATIONS[2], // City Center
      time: new Date(now.getTime() + 120 * 60000).toISOString(), // +2 hours
      maxSeats: 4,
      currentRiders: [MOCK_USERS[2]],
      status: 'OPEN',
      vehicleType: 'cab'
    },
    {
      id: 'mock3',
      creator: MOCK_USERS[3],
      destination: MOCK_DESTINATIONS[1], // Gate 1
      time: new Date(now.getTime() + 45 * 60000).toISOString(), // +45 mins
      maxSeats: 3,
      currentRiders: [MOCK_USERS[3], MOCK_USERS[4], MOCK_USERS[0]],
      status: 'FULL',
      vehicleType: 'auto'
    },
    {
      id: 'mock4',
      creator: MOCK_USERS[1],
      destination: MOCK_DESTINATIONS[0], // Metro
      time: new Date(now.getTime() + 5 * 60000).toISOString(), // +5 mins (Departing Soon)
      maxSeats: 4,
      currentRiders: [MOCK_USERS[1], MOCK_USERS[2], MOCK_USERS[4]],
      status: 'OPEN',
      vehicleType: 'cab'
    },
    {
      id: 'mock5',
      creator: INITIAL_USER,
      destination: MOCK_DESTINATIONS[3], // Grand Mall
      time: new Date(now.getTime() + 60 * 60000).toISOString(), // +1 hour
      maxSeats: 3,
      currentRiders: [INITIAL_USER],
      status: 'OPEN',
      vehicleType: 'auto'
    }
  ];
};

export const RideProvider = ({ children }) => {
  const [rides, setRides] = useState(() => {
    const saved = localStorage.getItem('unipool_rides');
    // Return saved rides if they exist and aren't empty, otherwise return mocks
    return (saved && JSON.parse(saved).length > 0) ? JSON.parse(saved) : generateMockRides();
  });

  const [user] = useState(INITIAL_USER);

  useEffect(() => {
    localStorage.setItem('unipool_rides', JSON.stringify(rides));
  }, [rides]);

  // Expiry Garbage Collector (Phase 4)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setRides(currentRides => 
        currentRides.filter(ride => new Date(ride.time) > now)
      );
    }, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const createRide = (destinationId, time, vehicleType) => {
    const destination = MOCK_DESTINATIONS.find(d => d.id === destinationId);
    const newRide = {
      id: Date.now().toString(),
      creator: user,
      destination: destination,
      time: time, // ISO string
      maxSeats: vehicleType === 'auto' ? 3 : 4,
      currentRiders: [user],
      status: 'OPEN',
      vehicleType,
      messages: []
    };
    setRides(prev => [...prev, newRide]);
    toast.success('Lobby created successfully!');
  };

  const joinRide = (rideId) => {
    setRides(prev => prev.map(ride => {
      if (ride.id === rideId) {
        // Validation: Check if already joined (Phase 3)
        if (ride.currentRiders.some(r => r.studentID === user.studentID)) {
          toast.error('You are already in this ride!');
          return ride; // Already joined
        }
        if (ride.currentRiders.length >= ride.maxSeats) {
          toast.error('This ride is full!');
          return ride; // Full
        }

        const updatedRiders = [...ride.currentRiders, user];
        const isFull = updatedRiders.length >= ride.maxSeats;
        
        toast.success('Joined ride successfully!');
        return {
          ...ride,
          currentRiders: updatedRiders,
          status: isFull ? 'FULL' : 'OPEN'
        };
      }
      return ride;
    }));
  };

  const leaveRide = (rideId) => {
      setRides(prev => prev.map(ride => {
          if (ride.id === rideId) {
              const updatedRiders = ride.currentRiders.filter(r => r.studentID !== user.studentID);
              toast.success('Left ride successfully.');
              return {
                  ...ride,
                  currentRiders: updatedRiders,
                  status: 'OPEN'
              };
          }
          return ride;
      }).filter(ride => ride.currentRiders.length > 0)); // Auto-delete if empty
  };

  const deleteRide = (rideId) => {
    setRides(prev => prev.filter(ride => ride.id !== rideId));
    toast.success('Ride cancelled successfully.');
  };

  const completeRide = (rideId) => {
    setRides(prev => prev.filter(ride => ride.id !== rideId));
    toast.success('Ride completed! Hope you saved money!');
  };

  const sendMessage = (rideId, text) => {
    setRides(prev => prev.map(ride => {
      if (ride.id === rideId) {
        const newMessage = {
          id: Date.now().toString(),
          sender: user.name,
          text,
          time: new Date().toISOString()
        };
        return { ...ride, messages: [...(ride.messages || []), newMessage] };
      }
      return ride;
    }));
  };

  return (
    <RideContext.Provider value={{ 
      rides, 
      user, 
      createRide, 
      joinRide, 
      leaveRide,
      deleteRide,
      completeRide,
      sendMessage,
      destinations: MOCK_DESTINATIONS 
    }}>
      {children}
    </RideContext.Provider>
  );
};
