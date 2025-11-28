import type { Appointment, EmergencyService, Customer, Plan, Pincode, ManagedEmergencyService, Advertisement, Society, Rider, RiderVehicle, Invoice } from './types';

export const appointments: Appointment[] = [
  { id: 'APP001', customer: { name: 'Chirag rajput', phone: '9876543210' }, rider: { name: 'Sushil Verma', phone: '8765432109' }, service: 'General Checkup', status: 'Completed', date: '2025-10-26', time: '10:00 AM', vehicle: 'MH12 AB1234' },
  { id: 'APP002', customer: { name: 'Siddharth singh', phone: '9988776655' }, rider: { name: 'Anuj Kumar', phone: '7654321098' }, service: 'Oil Change', status: 'Pending', date: '2025-10-27', time: '11:00 AM', vehicle: 'DL3C CD4567' },
  { id: 'APP003', customer: { name: 'Rohit thakur', phone: '9123456789' }, service: 'Tire Replacement', status: 'Pending', date: '2025-10-27', time: '02:00 PM', vehicle: 'GJ01 EF8901' },
];

export const emergencyServices: EmergencyService[] = [
  { id: 'EMG001', customer: { name: 'Aryan mehta', phone: '9876543211' }, rider: { name: 'Vaibhav Gupta', phone: '8765432108' }, service: 'Towing Required', serviceType: 'Towing', status: 'Completed', dateTime: '2025-10-25 08:30 PM' },
  { id: 'EMG002', customer: { name: 'Sikha pandey', phone: '9988776654' }, rider: { name: 'Sachin Tiwari', phone: '7654321097' }, service: 'Flat Tyre', serviceType: 'Flat Tyre', status: 'In-Progress', dateTime: '2025-10-26 10:00 AM' },
];

export const customers: Customer[] = [
  { id: 'CUST01', status: 'Active', accountStatus: 'Unblocked', assignedRider: 'Nikhil Yadav', customerDetails: { name: 'Rabab Kaur', email: 'rkaur@arovahan.com', phone: '9876543212' }, vehicleCount: 2, address: { society: 'Greenwood Park', pincode: '411028', date: '2025-01-15' }, membershipCount: 1, emergencyCount: 0, appointmentCount: 2, createdDate: '2025-01-10' },
  { id: 'CUST02', status: 'Inactive', accountStatus: 'Unblocked', customerDetails: { name: 'Riya tiwari', email: 'rtiwari@arovahan.com', phone: '9988776653' }, vehicleCount: 1, address: { society: 'Orchid Towers', pincode: '400053', date: '2025-02-20' }, membershipCount: 0, emergencyCount: 1, appointmentCount: 1, createdDate: '2025-02-18' },
  { id: 'CUST03', status: 'Active', accountStatus: 'Blocked', customerDetails: { name: 'Noor kaur', email: 'nkaur@arovahan.com', phone: '9123456788' }, vehicleCount: 1, address: { society: 'Palm Meadows', pincode: '560066', date: '2025-03-05' }, membershipCount: 1, emergencyCount: 2, appointmentCount: 5, createdDate: '2025-03-01' },
];

export const plans: Plan[] = [
    { id: 'PLN01', hsnSac: '998729', name: 'Basic Care', account: 'Individual', details: 'Basic vehicle maintenance plan', duration: '1 Year', appointmentCount: 4, emergencyCount: 1, status: 'Active' },
    { id: 'PLN02', hsnSac: '998729', name: 'Premium Plus', account: 'Family', details: 'Comprehensive plan with extra benefits', duration: '1 Year', appointmentCount: 8, emergencyCount: 3, status: 'Active' },
    { id: 'PLN03', hsnSac: '998729', name: 'Corporate Fleet', account: 'Corporate', details: 'Plan for managing multiple company vehicles', duration: '2 Years', appointmentCount: 50, emergencyCount: 20, status: 'Inactive' },
];

export const pincodes: Pincode[] = [
    { id: 'PIN01', pincode: '411057', city: 'Bandra', state: 'Maharashtra', status: 'Active', date: '2025-01-15' },
    { id: 'PIN02', pincode: '400092', city: 'Vashi', state: 'Maharashtra', status: 'Active', date: '2025-02-20' },
    { id: 'PIN03', pincode: '560001', city: 'Thane', state: 'Maharashtra', status: 'Inactive', date: '2025-03-25' },
];

export const managedEmergencyServices: ManagedEmergencyService[] = [
    { id: 'MES01', serviceName: 'Towing Service', amount: 1500, visitingCharge: 500, image: 'emergency-service-1', serviceType: 'Towing', status: 'Active' },
    { id: 'MES02', serviceName: 'Flat Tyre Assistance', amount: 300, visitingCharge: 150, image: 'emergency-service-1', serviceType: 'On-site Repair', status: 'Active' },
    { id: 'MES03', serviceName: 'Emergency Fuel Delivery', amount: 200, visitingCharge: 100, image: 'emergency-service-1', serviceType: 'Delivery', status: 'Inactive' },
];

export const advertisements: Advertisement[] = [
    { id: 'AD01', title: 'Monsoon Offer', image: 'advertisement-1', status: 'Published', linkingType: 'URL', linkingValue: 'https://arovahan.com/offer', publishedDate: '2025-06-01', endDate: '2025-07-31' },
    { id: 'AD02', title: 'Diwali Special Discount', image: 'advertisement-1', status: 'Unpublished', linkingType: 'None', publishedDate: '2025-10-01', endDate: '2025-10-31' },
    { id: 'AD03', title: 'New Year Service Pack', image: 'advertisement-1', status: 'Published', linkingType: 'Activity', linkingValue: 'PlanScreen', publishedDate: '2025-12-15', endDate: '2025-01-15' },
];

export const societies: Society[] = [
    { id: 'SOC01', onboardingStatus: 'Completed', name: 'Blue Ridge Hinjawadi', address: 'Phase 1, Hinjawadi Rajiv Gandhi Infotech Park', pincode: '411057', city: 'Navi Mumbai', state: 'Maharashtra', locationLink: '#', createdDate: '2025-04-10' },
    { id: 'SOC02', onboardingStatus: 'Pending', name: 'Lodha Sterling', address: 'Thane West', pincode: '400607', city: 'Thane', state: 'Maharashtra', locationLink: '#', createdDate: '2025-05-22' },
];

export const riders: Rider[] = [
    { id: 'RDR01', status: 'Active', riderStatus: 'Approved', jobStatus: 'Online', details: { name: 'Sanjay Patil', phone: '9876543210', email: 'sanjay@arovahan.com' }, government: { aadhar: '**** **** 1234', pan: 'ABCDE1234F' }, address: '123, Kotrud, Bandra', photos: { profile: 'rider-profile-1', aadhar: 'rider-aadhar-1' } },
    { id: 'RDR02', status: 'Inactive', riderStatus: 'Pending', jobStatus: 'Offline', details: { name: 'Vijay Kumar', phone: '9988776655', email: 'vijay@arovahan.com' }, government: { aadhar: '**** **** 5678', pan: 'FGHIJ5678K' }, address: '456, Andheri, Mumbai', photos: { profile: 'rider-profile-1', aadhar: 'rider-aadhar-1' } },
];

export const riderVehicles: RiderVehicle[] = [
    { id: 'VEH01', status: 'Active', fuelType: 'Petrol', registration: { number: 'MH14 AB1234', state: 'Maharashtra' }, vehicle: { brand: 'Honda', model: 'Activa' }, insurance: { provider: 'ICICI Lombard', expiry: '2024-08-15' }, puc: { provider: 'GoGreen PUC', expiry: '2024-02-15' }, documents: { rc: 'vehicle-rc-1', insurance: 'vehicle-insurance-1', puc: 'vehicle-puc-1' }, createdDate: '2025-01-20' },
    { id: 'VEH02', status: 'Inactive', fuelType: 'Electric', electricType: 'High Speed', registration: { number: 'KA05 CD5678', state: 'Karnataka' }, vehicle: { brand: 'Ather', model: '450X' }, insurance: { provider: 'HDFC Ergo', expiry: '2025-01-10' }, puc: { provider: 'N/A', expiry: 'N/A' }, documents: { rc: 'vehicle-rc-1', insurance: 'vehicle-insurance-1', puc: 'vehicle-puc-1' }, createdDate: '2025-03-05' },
];

export const invoices: Invoice[] = [
    { id: 'INV001', invoiceNumber: '2025-10-001', customerName: 'Laxman patil', date: '2025-10-26', amount: 1200, status: 'Paid', serviceType: 'General Checkup' },
    { id: 'INV002', invoiceNumber: '2025-10-002', customerName: 'Yash Iyer', date: '2025-10-25', amount: 2000, status: 'Paid', serviceType: 'Towing' },
    { id: 'INV003', invoiceNumber: '2025-10-003', customerName: 'Vaishnav Reddy', date: '2025-10-26', amount: 450, status: 'Pending', serviceType: 'Flat Tyre' },
];
