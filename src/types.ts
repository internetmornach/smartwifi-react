
export enum UserRole {
  SUPER_ADMIN = 'SuperAdmin',
  OPERATOR = 'Operator',
  VIEWER = 'Viewer'
}

export enum SubscriptionStatus {
  ACTIVE = 'Active',
  SUSPENDED = 'Suspended',
  PENDING = 'Pending'
}

export interface Subscriber {
  subscriberId: number;
  name: string;
  contactNumber: string;
  email: string;
  address: string;
  status: SubscriptionStatus;
  planId: number;
}

export interface Device {
  deviceId: number;
  macAddress: string;
  subscriberId: number;
  deviceType: string;
  registrationDate: string;
  status: 'Authorized' | 'Blocked';
}

export interface Plan {
  planId: number;
  name: string;
  bandwidthLimit: number; // in Mbps
  qosRule: string;
  cost: number;
}

export interface Session {
  sessionId: number;
  deviceId: number;
  startTime: string;
  endTime?: string;
  dataUsed: number; // in MB
  latency: number; // in ms
  status: 'Active' | 'Ended';
}

export interface RouterAP {
  routerId: number;
  location: string;
  model: string;
  status: 'Online' | 'Offline';
  connectedDeviceCount: number;
}
