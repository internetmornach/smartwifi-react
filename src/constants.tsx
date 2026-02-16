
import { Subscriber, SubscriptionStatus, Plan, RouterAP } from './types';

export const COLORS = {
  primary: '#0ea5e9', // Sky 500
  secondary: '#64748b', // Slate 500
  success: '#22c55e', // Green 500
  danger: '#ef4444', // Red 500
  warning: '#f59e0b', // Amber 500
};

export const MOCK_PLANS: Plan[] = [
  { planId: 1, name: 'Basic Home', bandwidthLimit: 20, qosRule: 'Standard', cost: 2000 },
  { planId: 2, name: 'Premium Business', bandwidthLimit: 50, qosRule: 'High Priority', cost: 5000 },
  { planId: 3, name: 'Ultimate Fiber', bandwidthLimit: 100, qosRule: 'Critical', cost: 10000 },
];

export const MOCK_SUBSCRIBERS: Subscriber[] = [
  {
    subscriberId: 101,
    name: 'Ngugi Peter Waweru',
    contactNumber: '+254712345678',
    email: 'p.ngugi@example.com',
    address: 'Gitaru, Kiambu',
    status: SubscriptionStatus.ACTIVE,
    planId: 2
  },
  {
    subscriberId: 102,
    name: 'Jane Mureithi',
    contactNumber: '+254722112233',
    email: 'j.mureithi@example.com',
    address: 'Waiyaki Way, Nairobi',
    status: SubscriptionStatus.SUSPENDED,
    planId: 1
  },
  {
    subscriberId: 103,
    name: 'Alice Kamau',
    contactNumber: '+254700998877',
    email: 'a.kamau@example.com',
    address: 'Rungiri, Kiambu',
    status: SubscriptionStatus.ACTIVE,
    planId: 3
  }
];

export const MOCK_ROUTERS: RouterAP[] = [
  { routerId: 1, location: 'Market Center A', model: 'OpenWrt AC1200', status: 'Online', connectedDeviceCount: 42 },
  { routerId: 2, location: 'Residential Block B', model: 'MikroTik hAP ac2', status: 'Online', connectedDeviceCount: 128 },
  { routerId: 3, location: 'Plaza Entrance', model: 'Ubiquiti U6 Pro', status: 'Offline', connectedDeviceCount: 0 },
];
