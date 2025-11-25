# UniPool Specifications

## A. Tech Stack
Frontend: React (Vite).
Styling: Tailwind CSS (Focus on high-contrast cards for outdoor visibility).
Icons: Lucide-React (Car, User, Clock, MapPin icons).
Data Handling: useReducer or ContextAPI with LocalStorage persistence (Simulating a backend).

## B. Module: The "Ride Board" (Home Screen)
Header:
Logo: "UniPool".
Filter Chips: "To Metro", "To Gate 1", "To City Center".

Active Lobbies (Grid):
Display cards for active rides.

Visual Logic:
Green Border = 1 or 2 seats open (Good to join).
Red Border = Full (Locked).
Yellow Border = Departing in < 5 mins.

Card Info: Destination, Time, "2/4 Joined", Estimated Cost/Person.

## C. Module: Ride Interaction (The Logic Core)
Create Ride:
Input: Destination, Time, Vehicle Type (Auto/Cab).
Logic: On submit, push a new object to the Rides array in LocalStorage.

Join Ride:
Validation: User cannot join a ride if they are already in another ride at the same time.
State Change: When user clicks join, update currentRiders count.

The "Locked" Screen (When Full):
Once 4/4 is reached, the card transforms into a "Meetup Pass".
Shows: "Meet at Main Gate", List of Rider Names, and a "Complete Ride" button to disband the group.

## D. Algorithms to Highlight (For the Project Evaluation)
Dynamic Fare Splitter:
CostPerPerson = TotalEstFare / currentRiders.length
(Show this math on screen to prove logic).

Expiry Garbage Collector:
useEffect that runs every minute. if (rideTime < currentTime) { deleteRide() }.
(Keeps the board clean).
