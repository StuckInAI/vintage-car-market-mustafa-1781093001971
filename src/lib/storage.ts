import { CarListing, AuctionListing, User, Bid } from '@/types';

const KEYS = {
  LISTINGS: 'vccp_listings',
  AUCTIONS: 'vccp_auctions',
  USERS: 'vccp_users',
  CURRENT_USER: 'vccp_current_user',
};

export function getListings(): CarListing[] {
  try {
    const data = localStorage.getItem(KEYS.LISTINGS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveListings(listings: CarListing[]): void {
  localStorage.setItem(KEYS.LISTINGS, JSON.stringify(listings));
}

export function addListing(listing: CarListing): void {
  const listings = getListings();
  listings.unshift(listing);
  saveListings(listings);
}

export function getAuctions(): AuctionListing[] {
  try {
    const data = localStorage.getItem(KEYS.AUCTIONS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveAuctions(auctions: AuctionListing[]): void {
  localStorage.setItem(KEYS.AUCTIONS, JSON.stringify(auctions));
}

export function addAuction(auction: AuctionListing): void {
  const auctions = getAuctions();
  auctions.unshift(auction);
  saveAuctions(auctions);
}

export function updateAuction(updatedAuction: AuctionListing): void {
  const auctions = getAuctions();
  const idx = auctions.findIndex(a => a.id === updatedAuction.id);
  if (idx !== -1) {
    auctions[idx] = updatedAuction;
    saveAuctions(auctions);
  }
}

export function getUsers(): User[] {
  try {
    const data = localStorage.getItem(KEYS.USERS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

export function addUser(user: User): void {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
}

export function getCurrentUser(): User | null {
  try {
    const data = localStorage.getItem(KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

export function addBidToAuction(auctionId: string, bid: Bid): AuctionListing | null {
  const auctions = getAuctions();
  const idx = auctions.findIndex(a => a.id === auctionId);
  if (idx === -1) return null;
  const auction = { ...auctions[idx] };
  auction.bids = [...auction.bids, bid];
  auction.currentBid = bid.amount;
  auction.highestBidderId = bid.bidderId;
  auction.highestBidderName = bid.bidderName;
  auctions[idx] = auction;
  saveAuctions(auctions);
  return auction;
}
