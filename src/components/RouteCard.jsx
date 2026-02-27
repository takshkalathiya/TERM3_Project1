import React, { useState } from 'react'; 

const gradients = [
  'from-gray-800 to-gray-700',
  'from-gray-800 to-blue-900/30',
  'from-gray-800 to-purple-900/30',
  'from-gray-800 to-green-900/30',
  'from-gray-800 to-red-900/30',
];

function RouteCard({id, name, times, index, isNext, platform, stops, nextTimes, onSelect, isFavorite, onToggleFavorite}) {
  const [expanded, setExpanded] = useState(false);
  const gradient = gradients[index % gradients.length];

  const [routeNumber, ...destinationParts] = name.split(' - ');
  const destination = destinationParts.join(' - ');

  return (
    <div
      className={`border border-gray-700 rounded-xl p-4 bg-gradient-to-br ${gradient} transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-blue-500 cursor-pointer animate-float ${
        isNext ? 'border-yellow-500 shadow-lg shadow-yellow-500/20' : 'border-gray-700'
      }`}
      onClick={() => onSelect(name)} 
    >
      <div>
        <h3 className="font-medium text-gray-200">{routeNumber}</h3>
        <p className="text-sm text-gray-400">{destination}</p>
      </div>

      {/* Main arrival times */}
      <div className="mt-2 flex flex-wrap gap-2">
        {times.map((time, idx) => (
          <span
            key={idx}
            className="bg-gray-700/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-300 shadow-sm"
          >
            {time}
          </span>
        ))}
      </div>
      <button 
      onClick = {(e) => {
        e.stopPropagation();
        onToggleFavorite(id);
      }}
      className="text-yellow-500 hover:text-yellow-400"
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
        <span>🚉 Platform {platform}</span>
        <span>🛑 {stops} stops</span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setExpanded(!expanded);
        }}
        className="text-blue-400 text-xs mt-2 hover:underline"
      >
        {expanded ? 'Show less' : 'Show more times'}
      </button>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-700">
          <p className="text-xs text-gray-400">All upcoming times:</p>
          <div className="flex gap-2 mt-1">
            {nextTimes.map((time, i) => (
              <span key={i} className="bg-gray-700/50 px-2 py-1 rounded text-xs">
                {time}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default RouteCard;