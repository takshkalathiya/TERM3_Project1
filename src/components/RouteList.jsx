import React from 'react';
import RouteCard from './RouteCard';

function RouteList({routes,nextRouteId, onSelectRoute, favorites, toggleFavorite}) {
  return (
    <section className="space-y-4">
      {routes.map((route, idx) => (
        <RouteCard
          key={route.id}
          id={route.id}
          name={route.name}
          times={route.times}
          index={idx}
          isNext={route.id === nextRouteId}
          platform={route.platform}
          stops={route.stops}
          nextTimes={route.nextTimes}
          onSelect={onSelectRoute}
          isFavorite={favorites.includes(route.id)}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </section>
  );
}

export default RouteList;