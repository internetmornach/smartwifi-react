
import { Subscriber, RouterAP, Plan } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Network response was not ok');
  }
  return response.json();
};

export const api = {
  subscribers: {
    getAll: async (): Promise<Subscriber[]> => {
      try {
        const data = await fetch(`${API_BASE_URL}/subscribers`);
        return handleResponse(data);
      } catch (error) {
        console.error("Fetch error:", error);
        throw error;
      }
    },
    create: async (subscriber: Partial<Subscriber>): Promise<Subscriber> => {
      const data = await fetch(`${API_BASE_URL}/subscribers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscriber),
      });
      return handleResponse(data);
    }
  },
  infrastructure: {
    getRouters: async (): Promise<RouterAP[]> => {
      const data = await fetch(`${API_BASE_URL}/infrastructure`);
      return handleResponse(data);
    }
  },
  stats: {
    getOverview: async () => {
      const data = await fetch(`${API_BASE_URL}/stats/overview`);
      return handleResponse(data);
    }
  },
  // Plans are relatively static, can be kept as a separate fetch if needed
  plans: {
    getAll: async (): Promise<Plan[]> => {
       // In a real app, this would be /api/plans
       return [
        { planId: 1, name: 'Basic Home', bandwidthLimit: 20, qosRule: 'Standard', cost: 2000 },
        { planId: 2, name: 'Premium Business', bandwidthLimit: 50, qosRule: 'High Priority', cost: 5000 },
        { planId: 3, name: 'Ultimate Fiber', bandwidthLimit: 100, qosRule: 'Critical', cost: 10000 },
      ];
    }
  }
};
