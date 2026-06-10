import { useState, useEffect } from 'react';
import { CarListing } from '@/types';
import { getListings, saveListings, addListing as addListingToStorage } from '@/lib/storage';
import { initialListings } from '@/lib/mockData';

export function useListings() {
  const [listings, setListings] = useState<CarListing[]>([]);

  useEffect(() => {
    let stored = getListings();
    if (stored.length === 0) {
      saveListings(initialListings);
      stored = initialListings;
    }
    setListings(stored);
  }, []);

  const addListing = (listing: CarListing) => {
    addListingToStorage(listing);
    setListings(getListings());
  };

  const refresh = () => {
    setListings(getListings());
  };

  return { listings, addListing, refresh };
}
