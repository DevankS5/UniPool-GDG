import React from 'react';
import { Toaster } from 'react-hot-toast';
import { RideProvider } from './context/RideContext';
import RideBoard from './components/RideBoard';

function App() {
  return (
    <RideProvider>
      <Toaster position="top-center" />
      <RideBoard />
    </RideProvider>
  );
}

export default App;
