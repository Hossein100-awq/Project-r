import React from 'react';
import './index.css';
import Home from './Pages/Home';
import { DarkModeProvider } from './Context/DarkModeContext';

function App() {
  return (
    <DarkModeProvider>
      <div className="site-wrapper">
        <Home />
      </div>
    </DarkModeProvider>
  );
}

export default App;
