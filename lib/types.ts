export type Appointment = {
  id: string;
  customer: { name: string; phone: string };
  rider?: { name: string; phone: string };
  service: string;
  status: 'Pending' | 'Completed' | 'Cancelled';
  date: string;
  time: string;
  vehicle: string;
};

export type EmergencyService = {
  id: string;
  customer: { name: string; phone: string };
  rider: { name: string; phone: string };
  service: string;
  serviceType: 'Towing' | 'Flat Tyre' | 'Fuel' | 'Other';
  status: 'Pending' | 'In-Progress' | 'Completed';
  dateTime: string;
};

export type Customer = {
  id: string;
  status: 'Active' | 'Inactive';
  accountStatus: 'Blocked' | 'Unblocked';
  assignedRider?: string;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
  };
  vehicleCount: number;
  address: {
    society: string;
    pincode: string;
    date: string;
  };
  membershipCount: number;
  emergencyCount: number;
  appointmentCount: number;
  createdDate: string;
};

export type Plan = {
  id: string;
  hsnSac: string;
  name: string;
  account: string;
  details: string;
  duration: string;
  appointmentCount: number;
  emergencyCount: number;
  status: 'Active' | 'Inactive';
};

export type Pincode = {
  id: string;
  pincode: string;
  city: string;
  state: string;
  status: 'Active' | 'Inactive';
  date: string;
};

export type ManagedEmergencyService = {
    id: string;
    serviceName: string;
    amount: number;
    visitingCharge: number;
    image: string;
    serviceType: string;
    status: 'Active' | 'Inactive';
};

export type Advertisement = {
  id: string;
  title: string;
  image: string;
  status: 'Published' | 'Unpublished';
  linkingType: 'None' | 'URL' | 'Activity';
  linkingValue?: string;
  publishedDate: string;
  endDate: string;
};

export type Society = {
  id: string;
  onboardingStatus: 'Completed' | 'Pending';
  name: string;
  address: string;
  pincode: string;
  city: string;
  state: string;
  locationLink: string;
  createdDate: string;
};

export type Rider = {
  id: string;
  status: 'Active' | 'Inactive';
  riderStatus: 'Approved' | 'Pending' | 'Rejected';
  jobStatus: 'Online' | 'Offline' | 'On-Duty';
  details: {
    name: string;
    phone: string;
    email: string;
  };
  government: {
    aadhar: string;
    pan: string;
  };
  address: string;
  photos: {
    profile: string;
    aadhar: string;
  };
};

export type RiderVehicle = {
  id: string;
  status: 'Active' | 'Inactive';
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'Electric';
  electricType?: string;
  registration: {
    number: string;
    state: string;
  };
  vehicle: {
    brand: string;
    model: string;
  };
  insurance: {
    provider: string;
    expiry: string;
  };
  puc: {
    provider: string;
    expiry: string;
  };
  documents: {
    rc: string;
    insurance: string;
    puc: string;
  };
  createdDate: string;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  customerName: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  serviceType: string;
};
