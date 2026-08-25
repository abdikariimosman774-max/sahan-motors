import { useState, useEffect, useCallback } from 'react';

export type ProfileTab = 'profile' | 'orders' | 'settings';

export type Route =
  | { name: 'home' }
  | { name: 'buy' }
  | { name: 'rent' }
  | { name: 'details'; id: string }
  | { name: 'wishlist' }
  | { name: 'profile'; tab: ProfileTab };

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('buy')) return { name: 'buy' };
  if (hash.startsWith('rent')) return { name: 'rent' };
  if (hash.startsWith('car/')) {
    const id = hash.split('/')[1];
    if (id) return { name: 'details', id };
  }
  if (hash.startsWith('wishlist')) return { name: 'wishlist' };
  if (hash.startsWith('profile')) {
    const parts = hash.split('/');
    const tab = parts[1] as ProfileTab | undefined;
    if (tab === 'orders' || tab === 'settings') return { name: 'profile', tab };
    return { name: 'profile', tab: 'profile' };
  }
  return { name: 'home' };
}

function routeToHash(route: Route): string {
  switch (route.name) {
    case 'home': return '#/';
    case 'buy': return '#/buy';
    case 'rent': return '#/rent';
    case 'details': return `#/car/${route.id}`;
    case 'wishlist': return '#/wishlist';
    case 'profile': return `#/profile/${route.tab}`;
  }
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to: Route) => {
    window.location.hash = routeToHash(to);
  }, []);

  return { route, navigate };
}

export { routeToHash };
