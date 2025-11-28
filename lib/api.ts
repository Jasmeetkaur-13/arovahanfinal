// Mock API service layer for all modules
// In production, these would call actual backend endpoints

import type { 
  Customer, Appointment, EmergencyService, Plan, Pincode, 
  ManagedEmergencyService, Advertisement, Society, Rider, 
  RiderVehicle, Invoice 
} from './types';
import { 
  customers, appointments, emergencyServices, plans, pincodes,
  managedEmergencyServices, advertisements, societies, riders,
  riderVehicles, invoices
} from './data';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Store for soft-deleted records
const deletedRecords: Map<string, any[]> = new Map();

// Generic CRUD operations
export class ApiService<T extends { id: string }> {
  private data: T[];
  private moduleName: string;

  constructor(data: T[], moduleName: string) {
    this.data = [...data];
    this.moduleName = moduleName;
  }

  async getAll(filters?: any): Promise<T[]> {
    await delay(300);
    let result = [...this.data];
    
    // Apply filters
    if (filters) {
      // Generic filtering logic
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        result = result.filter(item => 
          JSON.stringify(item).toLowerCase().includes(searchLower)
        );
      }
      if (filters.status) {
        result = result.filter((item: any) => item.status === filters.status);
      }
    }
    
    return result;
  }

  async getById(id: string): Promise<T | null> {
    await delay(200);
    return this.data.find(item => item.id === id) || null;
  }

  async create(item: Omit<T, 'id'>): Promise<T> {
    await delay(500);
    const newItem = {
      ...item,
      id: `${this.moduleName.toUpperCase()}${Date.now()}`,
      createdDate: new Date().toISOString().split('T')[0],
    } as T;
    this.data.push(newItem);
    this.logAudit('CREATE', newItem.id, newItem);
    return newItem;
  }

  async update(id: string, updates: Partial<T>): Promise<T> {
    await delay(400);
    const index = this.data.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Record not found');
    
    const oldItem = { ...this.data[index] };
    const updatedItem = { ...this.data[index], ...updates } as T;
    this.data[index] = updatedItem;
    
    this.logAudit('UPDATE', id, updatedItem, oldItem);
    return updatedItem;
  }

  async delete(id: string, permanent: boolean = false): Promise<void> {
    await delay(400);
    const index = this.data.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Record not found');
    
    const item = this.data[index];
    
    if (permanent) {
      this.data.splice(index, 1);
      this.logAudit('DELETE_PERMANENT', id, item);
    } else {
      // Soft delete
      if (!deletedRecords.has(this.moduleName)) {
        deletedRecords.set(this.moduleName, []);
      }
      deletedRecords.get(this.moduleName)!.push(item);
      this.data.splice(index, 1);
      this.logAudit('DELETE_SOFT', id, item);
    }
  }

  async restore(id: string): Promise<T> {
    await delay(400);
    const deleted = deletedRecords.get(this.moduleName);
    if (!deleted) throw new Error('No deleted records found');
    
    const index = deleted.findIndex((item: any) => item.id === id);
    if (index === -1) throw new Error('Deleted record not found');
    
    const item = deleted[index];
    deleted.splice(index, 1);
    this.data.push(item);
    
    this.logAudit('RESTORE', id, item);
    return item;
  }

  async toggleStatus(id: string): Promise<T> {
    await delay(300);
    const item = this.data.find(i => i.id === id);
    if (!item) throw new Error('Record not found');
    
    const currentStatus = (item as any).status;
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    
    return this.update(id, { status: newStatus } as Partial<T>);
  }

  private logAudit(action: string, id: string, newData: any, oldData?: any) {
    // In production, this would send to audit log service
    console.log(`[AUDIT] ${action}`, {
      module: this.moduleName,
      id,
      timestamp: new Date().toISOString(),
      newData,
      oldData
    });
  }
}

// Create API instances for each module
export const customerApi = new ApiService<Customer>(customers, 'customer');
export const appointmentApi = new ApiService<Appointment>(appointments, 'appointment');
export const emergencyServiceApi = new ApiService<EmergencyService>(emergencyServices, 'emergency');
export const planApi = new ApiService<Plan>(plans, 'plan');
export const pincodeApi = new ApiService<Pincode>(pincodes, 'pincode');
export const managedEmergencyServiceApi = new ApiService<ManagedEmergencyService>(managedEmergencyServices, 'managedEmergency');
export const advertisementApi = new ApiService<Advertisement>(advertisements, 'advertisement');
export const societyApi = new ApiService<Society>(societies, 'society');
export const riderApi = new ApiService<Rider>(riders, 'rider');
export const riderVehicleApi = new ApiService<RiderVehicle>(riderVehicles, 'riderVehicle');
export const invoiceApi = new ApiService<Invoice>(invoices, 'invoice');

// Specialized functions
export const assignRider = async (module: 'appointment' | 'customer', id: string, riderId: string) => {
  await delay(400);
  const api = module === 'appointment' ? appointmentApi : customerApi;
  const item = await api.getById(id);
  if (!item) throw new Error('Record not found');
  
  if (module === 'appointment') {
    const rider = await riderApi.getById(riderId);
    return api.update(id, { 
      rider: rider ? { name: rider.details.name, phone: rider.details.phone } : undefined 
    } as Partial<Appointment>);
  } else {
    const rider = await riderApi.getById(riderId);
    return api.update(id, { 
      assignedRider: rider ? rider.details.name : undefined 
    } as Partial<Customer>);
  }
};

export const cancelAppointment = async (id: string) => {
  await delay(400);
  return appointmentApi.update(id, { status: 'Cancelled' } as Partial<Appointment>);
};

export const updateEmergencyStatus = async (id: string, status: 'Pending' | 'In-Progress' | 'Completed') => {
  await delay(400);
  return emergencyServiceApi.update(id, { status } as Partial<EmergencyService>);
};

