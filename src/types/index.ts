export type CarCondition = 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'For Parts';
export type CarTransmission = 'Automatic' | 'Manual' | '4-Speed Manual' | '5-Speed Manual' | '3-Speed Automatic' | 'Semi-Automatic';
export type CarFuelType = 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid' | 'Other';
export type CarBodyStyle = 'Sedan' | 'Coupe' | 'Convertible' | 'Station Wagon' | 'SUV' | 'Truck' | 'Van' | 'Roadster' | 'Fastback' | 'Hardtop' | 'Cabriolet';
export type CarDrivetrain = 'RWD' | 'FWD' | 'AWD' | '4WD';
export type ListingStatus = 'active' | 'sold' | 'pending';
export type AuctionStatus = 'upcoming' | 'live' | 'ended' | 'sold';

export interface CarListing {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  condition: CarCondition;
  transmission: CarTransmission;
  fuelType: CarFuelType;
  bodyStyle: CarBodyStyle;
  drivetrain: CarDrivetrain;
  exteriorColor: string;
  interiorColor: string;
  engineSize: string;
  horsepower: number;
  doors: number;
  vin: string;
  location: string;
  description: string;
  features: string[];
  images: string[];
  sellerName: string;
  sellerPhone: string;
  sellerEmail: string;
  status: ListingStatus;
  createdAt: string;
  userId: string;
}

export interface AuctionListing {
  id: string;
  carId: string;
  car: CarListing;
  reservePrice: number;
  startingBid: number;
  currentBid: number;
  highestBidderId: string;
  highestBidderName: string;
  auctionDurationHours: number;
  startTime: string;
  endTime: string;
  status: AuctionStatus;
  bids: Bid[];
  sellerId: string;
  sellerName: string;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderId: string;
  bidderName: string;
  amount: number;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'seller' | 'bidder' | 'both';
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export type SortOption = 'price_asc' | 'price_desc' | 'year_asc' | 'year_desc' | 'mileage_asc' | 'newest';

export interface CarFilters {
  make: string;
  model: string;
  yearMin: string;
  yearMax: string;
  priceMin: string;
  priceMax: string;
  mileageMax: string;
  condition: string;
  transmission: string;
  fuelType: string;
  bodyStyle: string;
  drivetrain: string;
  location: string;
  sort: SortOption;
}
