export interface User {
  id: string;
  name: string;
  mobile: string;
  role: 'driver' | 'goods_owner';
  email?: string;
  profileImage?: string;
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  pickupLocation: string;
  dropoffLocation: string;
  budget: number;
  preferredDate: string;
  status: 'unassigned' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  goodsOwnerId: string;
  driverId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Driver extends User {
  vehicleType?: string;
  licenseNumber?: string;
  vehicleNumber?: string;
  rating?: number;
  completedJobs?: number;
}

export interface GoodsOwner extends User {
  companyName?: string;
  savedLocations?: string[];
}

export interface JobOffer {
  id: string;
  jobId: string;
  driverId: string;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}