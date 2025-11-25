# UniPool Project Report

## 1. The "Lobby Filling Algorithm"

The core of UniPool is the dynamic lobby system which optimizes for vehicle occupancy and cost sharing.

### Logic Flow:
1.  **Creation**: A user creates a lobby (Ride) with a specific destination, time, and vehicle type (Auto/Cab).
2.  **Joining**: Other users can view active lobbies.
    *   **Constraint 1**: Users cannot join if the lobby is full (`currentRiders.length >= maxSeats`).
    *   **Constraint 2**: Users cannot join if they are already in the lobby.
3.  **State Transition**:
    *   If `currentRiders < maxSeats`, status is `OPEN`.
    *   If `currentRiders == maxSeats`, status becomes `FULL`.
4.  **Cost Calculation**:
    *   The cost is dynamically calculated as `TotalFare / currentRiders.length`.
    *   This incentivizes users to wait for a full car to minimize their individual cost.

### Code Implementation (Snippet):
```javascript
const joinRide = (rideId) => {
  setRides(prev => prev.map(ride => {
    if (ride.id === rideId) {
      // ... validation ...
      const updatedRiders = [...ride.currentRiders, user];
      const isFull = updatedRiders.length >= ride.maxSeats;
      
      return {
        ...ride,
        currentRiders: updatedRiders,
        status: isFull ? 'FULL' : 'OPEN'
      };
    }
    return ride;
  }));
};
```

## 2. Expiry Garbage Collector

To keep the "Ride Board" clean and relevant, we implemented an automatic cleanup mechanism.

*   **Mechanism**: A `useEffect` hook runs every 60 seconds.
*   **Logic**: It compares the `ride.time` with the current time (`new Date()`).
*   **Action**: If `ride.time < now`, the ride is filtered out of the state, effectively deleting it.

```javascript
useEffect(() => {
  const interval = setInterval(() => {
    const now = new Date();
    setRides(currentRides => 
      currentRides.filter(ride => new Date(ride.time) > now)
    );
  }, 60000);
  return () => clearInterval(interval);
}, []);
```

## 3. Tech Stack & Design Choices

*   **React + Vite**: For fast development and performance.
*   **Tailwind CSS**: For rapid UI development with a focus on mobile-first design.
*   **Context API**: For global state management without the overhead of Redux.
*   **LocalStorage**: To persist data across page reloads, simulating a backend database.
