import React from 'react';

function Header() {
  return (
    <header className="mb-4">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse-subtle">
        CityTransit Live
      </h1>
      <p className="text-sm text-gray-400">Real-Time Departures</p>
    </header>
  );
}

export default Header;