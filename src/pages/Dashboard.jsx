import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Controls from '../components/Controls';
import RouteList from '../components/RouteList';
import Footer from '../components/Footer';
import SkeletonCard from '../components/SkeletonCard';

function Dashboard() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState('');
  const [lastUpdated, setLastUpdated] = useState('Never');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [error,setError] = useState(null)
  const [favorites,setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoriteRoutes')
    return saved ? JSON.parse(saved) : [];
  })
  useEffect(() => {
      localStorage.setItem('favoriteRoutes',JSON.stringify(favorites))
  },[favorites])
  const toggleFavorite = (routeId) => {
    setFavorites(prev =>
      prev.includes(routeId)
       ? prev.filter(id => id !== routeId)
       : [...prev,routeId]
    )
  }
  const transformData = (todos) => {
    return todos.slice(0, 8).map((todo) => {
      const arrival = Math.floor(Math.random() * 20) + 1;
      const destination = todo.title.split(' ').slice(0, 2).join(' ') || 'Unknown';
      const platform = Math.floor(Math.random() * 5) + 1;
      const stops = Math.floor(Math.random() * 16) + 5;
      const nextTimes = [
      arrival + 5 + Math.floor(Math.random() * 10),
      arrival + 15 + Math.floor(Math.random() * 15)
    ];
      return {
        id: todo.id,
        name: `Route ${todo.id} - ${destination}`,
        times: [
          todo.completed ? '(On time)' : '(Delayed)',
          `${arrival} min`
        ],
        platform,
        stops,
        nextTimes: nextTimes.map(t => `${t} min`),
        rawTime: arrival,
      };
    });
  };

  const fetchRoutes = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos');
      const data = await response.json();
      const transformed = transformData(data);
      setRoutes(transformed);
      if (transformed.length > 0 && !selectedRoute) {
        setSelectedRoute(transformed[0].name);
      }
      setLastUpdated(new Date().toLocaleTimeString());
      setCountdown(30);
    } catch (error) {
      console.error('Fetch failed:', error);
      setError('Failed To Load Routes... Please Try Again....');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (countdown === 0) {
      fetchRoutes();
    }
  }, [countdown]);

  const nextRouteId = routes.length > 0
    ? routes.reduce((prev, curr) => (prev.rawTime < curr.rawTime ? prev : curr)).id
    : null;

  useEffect(() => {
    console.log('Routes updated:', routes);
  }, [routes]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-800/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-gray-700">
        <Header />
        <Controls
          selectedRoute={selectedRoute}
          setSelectedRoute={setSelectedRoute}
          onRefresh={fetchRoutes}
          routes={routes}
        />
        <div className="mb-4">
          <h2 className="font-semibold text-lg text-gray-300">
            {selectedRoute || 'Select a route'}
          </h2>
          <p className="text-xs text-gray-500">Last Updated: {lastUpdated}</p>
        </div>
        {loading ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <>
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}
          <RouteList routes={routes} nextRouteId={nextRouteId} onSelectRoute={setSelectedRoute} favorites={favorites} toggleFavorite={toggleFavorite}/>
          </>
        )}
        <Footer countdown={countdown} />
      </div>
    </div>
  );
}

export default Dashboard;