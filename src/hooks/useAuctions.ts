import { useState, useEffect, useCallback } from 'react';
import { AuctionListing, Bid } from '@/types';
import { getAuctions, saveAuctions, addAuction as addAuctionToStorage, addBidToAuction, generateId } from '@/lib/storage';
import { createInitialAuctions } from '@/lib/mockData';
import { getListings, saveListings } from '@/lib/storage';
import { initialListings } from '@/lib/mockData';

export function useAuctions() {
  const [auctions, setAuctions] = useState<AuctionListing[]>([]);

  const loadAuctions = useCallback(() => {
    let stored = getAuctions();
    if (stored.length === 0) {
      let listings = getListings();
      if (listings.length === 0) {
        saveListings(initialListings);
        listings = initialListings;
      }
      const initial = createInitialAuctions(listings);
      saveAuctions(initial);
      stored = initial;
    }
    // Update statuses based on time
    const now = new Date();
    const updated = stored.map(a => {
      if (a.status === 'live' && new Date(a.endTime) <= now) {
        return { ...a, status: 'ended' as const };
      }
      return a;
    });
    saveAuctions(updated);
    setAuctions(updated);
  }, []);

  useEffect(() => {
    loadAuctions();
    const interval = setInterval(loadAuctions, 10000);
    return () => clearInterval(interval);
  }, [loadAuctions]);

  const addAuction = (auction: AuctionListing) => {
    addAuctionToStorage(auction);
    setAuctions(getAuctions());
  };

  const placeBid = (auctionId: string, amount: number, bidderId: string, bidderName: string): { success: boolean; error?: string } => {
    const auction = auctions.find(a => a.id === auctionId);
    if (!auction) return { success: false, error: 'Auction not found' };
    if (auction.status !== 'live') return { success: false, error: 'Auction is not active' };
    if (new Date(auction.endTime) <= new Date()) return { success: false, error: 'Auction has ended' };
    const minBid = auction.currentBid > 0 ? auction.currentBid + 100 : auction.startingBid;
    if (amount < minBid) return { success: false, error: `Minimum bid is $${minBid.toLocaleString()}` };

    const bid: Bid = {
      id: generateId(),
      auctionId,
      bidderId,
      bidderName,
      amount,
      timestamp: new Date().toISOString(),
    };
    addBidToAuction(auctionId, bid);
    setAuctions(getAuctions());
    return { success: true };
  };

  return { auctions, addAuction, placeBid, refresh: loadAuctions };
}
