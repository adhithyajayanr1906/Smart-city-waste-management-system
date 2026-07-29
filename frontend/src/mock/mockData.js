/**
 * Centralized Realistic Mock Data Store
 * Smart City Waste Management System
 */

export const INITIAL_BINS = [
  {
    id: "B08",
    ward: "Ward 08",
    area: "Central Market Square",
    fillLevel: 92,
    predictedFullTime: "35 minutes",
    priority: "CRITICAL",
    lastCollected: "2026-07-28 16:30",
    latitude: 28.6139,
    longitude: 77.2090,
    status: "Active",
    type: "Public Compactor",
    capacityLiters: 1200
  },
  {
    id: "B14",
    ward: "Ward 12",
    area: "Green Park Metro Gate 2",
    fillLevel: 81,
    predictedFullTime: "1 hour",
    priority: "HIGH",
    lastCollected: "2026-07-29 08:00",
    latitude: 28.6210,
    longitude: 77.2150,
    status: "Active",
    type: "Solar Smart Bin",
    capacityLiters: 800
  },
  {
    id: "B03",
    ward: "Ward 05",
    area: "Tech Park Block C",
    fillLevel: 62,
    predictedFullTime: "3 hours",
    priority: "NORMAL",
    lastCollected: "2026-07-29 09:15",
    latitude: 28.6180,
    longitude: 77.2020,
    status: "Active",
    type: "Standard Underground",
    capacityLiters: 1500
  },
  {
    id: "B22",
    ward: "Ward 08",
    area: "Sunset Boulevard Residential",
    fillLevel: 95,
    predictedFullTime: "15 minutes",
    priority: "CRITICAL",
    lastCollected: "2026-07-28 12:00",
    latitude: 28.6110,
    longitude: 77.2180,
    status: "Active",
    type: "Public Bin",
    capacityLiters: 600
  },
  {
    id: "B19",
    ward: "Ward 03",
    area: "City Hospital Gate 1",
    fillLevel: 78,
    predictedFullTime: "1.5 hours",
    priority: "HIGH",
    lastCollected: "2026-07-29 06:45",
    latitude: 28.6250,
    longitude: 77.2080,
    status: "Active",
    type: "Hazardous / Medical Bin",
    capacityLiters: 500
  },
  {
    id: "B05",
    ward: "Ward 01",
    area: "Civic Center South",
    fillLevel: 45,
    predictedFullTime: "5 hours",
    priority: "NORMAL",
    lastCollected: "2026-07-29 10:30",
    latitude: 28.6080,
    longitude: 77.2010,
    status: "Active",
    type: "Recycling Station",
    capacityLiters: 1000
  },
  {
    id: "B11",
    ward: "Ward 12",
    area: "Riverside Promenade",
    fillLevel: 88,
    predictedFullTime: "40 minutes",
    priority: "CRITICAL",
    lastCollected: "2026-07-28 18:20",
    latitude: 28.6170,
    longitude: 77.2220,
    status: "Active",
    type: "Solar Smart Bin",
    capacityLiters: 800
  },
  {
    id: "B30",
    ward: "Ward 05",
    area: "High Street Shopping Plaza",
    fillLevel: 30,
    predictedFullTime: "8 hours",
    priority: "NORMAL",
    lastCollected: "2026-07-29 11:00",
    latitude: 28.6230,
    longitude: 77.1980,
    status: "Active",
    type: "Standard Bin",
    capacityLiters: 600
  }
];

export const INITIAL_VEHICLES = [
  {
    id: "T01",
    registrationNumber: "DL-01-EV-4829",
    driverId: "D102",
    driverName: "Rajesh Kumar",
    fuelLevel: 72,
    capacity: 48,
    engineCondition: "Good",
    tyreCondition: "Good",
    gpsStatus: "Active",
    overallStatus: "READY",
    status: "Collecting",
    currentArea: "Ward 08 - Central Market",
    latitude: 28.6125,
    longitude: 77.2075,
    lastUpdate: "2 mins ago"
  },
  {
    id: "T05",
    registrationNumber: "DL-01-EV-9921",
    driverId: "D108",
    driverName: "Vikram Singh",
    fuelLevel: 85,
    capacity: 65,
    engineCondition: "Good",
    tyreCondition: "Good",
    gpsStatus: "Active",
    overallStatus: "READY",
    status: "Approaching Ward 08",
    currentArea: "Ward 08 - Residential",
    latitude: 28.6145,
    longitude: 77.2085,
    lastUpdate: "Just now"
  },
  {
    id: "T03",
    registrationNumber: "DL-01-EV-1044",
    driverId: "D105",
    driverName: "Amit Sharma",
    fuelLevel: 90,
    capacity: 98,
    engineCondition: "Good",
    tyreCondition: "Check Rear Left",
    gpsStatus: "Active",
    overallStatus: "NEAR FULL",
    status: "Full",
    currentArea: "Ward 12 - Metro Station",
    latitude: 28.6215,
    longitude: 77.2140,
    lastUpdate: "5 mins ago"
  },
  {
    id: "T08",
    registrationNumber: "DL-01-EV-3310",
    driverId: "D112",
    driverName: "Suresh Patel",
    fuelLevel: 18,
    capacity: 20,
    engineCondition: "Warning - Low Fuel",
    tyreCondition: "Good",
    gpsStatus: "Active",
    overallStatus: "ATTENTION NEEDED",
    status: "Disposal Trip",
    currentArea: "Ward 01 - Processing Facility",
    latitude: 28.6050,
    longitude: 77.1950,
    lastUpdate: "8 mins ago"
  },
  {
    id: "T12",
    registrationNumber: "DL-01-EV-7788",
    driverId: "D119",
    driverName: "Manoj Verma",
    fuelLevel: 60,
    capacity: 10,
    engineCondition: "Hydraulic Pressure Fault",
    tyreCondition: "Good",
    gpsStatus: "Active",
    overallStatus: "MAINTENANCE",
    status: "Breakdown",
    currentArea: "Depot 2 - Service Bay",
    latitude: 28.6300,
    longitude: 77.2100,
    lastUpdate: "30 mins ago"
  }
];

export const INITIAL_DRIVERS = [
  {
    id: "D102",
    name: "Rajesh Kumar",
    assignedVehicle: "T01",
    currentArea: "Ward 08 - Central Market",
    status: "Collecting",
    collectionsCompleted: 96,
    onTimeRate: 94,
    missedCollections: 0,
    verifiedComplaintsAgainst: 1,
    performancePoints: 920,
    level: "Gold Tier",
    monthlyRank: 2,
    mobile: "+91 98765 43210"
  },
  {
    id: "D108",
    name: "Vikram Singh",
    assignedVehicle: "T05",
    currentArea: "Ward 08 - Residential",
    status: "Available",
    collectionsCompleted: 112,
    onTimeRate: 98,
    missedCollections: 0,
    verifiedComplaintsAgainst: 0,
    performancePoints: 1050,
    level: "Platinum Tier",
    monthlyRank: 1,
    mobile: "+91 98123 45678"
  },
  {
    id: "D105",
    name: "Amit Sharma",
    assignedVehicle: "T03",
    currentArea: "Ward 12 - Metro Station",
    status: "Disposal Trip",
    collectionsCompleted: 84,
    onTimeRate: 89,
    missedCollections: 1,
    verifiedComplaintsAgainst: 2,
    performancePoints: 780,
    level: "Silver Tier",
    monthlyRank: 5,
    mobile: "+91 97654 32109"
  }
];

export const INITIAL_CITIZENS = [
  {
    id: "CIT_1001",
    name: "Aanya Sharma",
    email: "aanya.sharma@example.com",
    mobile: "+91 98765 12345",
    city: "Smart City One",
    ward: "Ward 08",
    ecoPoints: 480,
    validComplaints: 12
  }
];

export const INITIAL_COMPLAINTS = [
  {
    id: "CMP1024",
    citizenId: "CIT_1001",
    citizenName: "Aanya Sharma",
    type: "Overflowing Public Bin",
    description: "Bin B08 in Market Square is overflowing onto the main sidewalk. Smell is becoming unbearable.",
    area: "Central Market Square",
    ward: "Ward 08",
    date: "2026-07-29",
    time: "10:15 AM",
    status: "VERIFIED",
    rewardPoints: 20,
    evidenceImage: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80",
    timeline: [
      { step: "Submitted", date: "2026-07-29 10:15 AM", completed: true },
      { step: "Under Review", date: "2026-07-29 10:45 AM", completed: true },
      { step: "Verified", date: "2026-07-29 11:20 AM", completed: true },
      { step: "Resolved", date: "Pending Truck T01 Arrival", completed: false }
    ]
  },
  {
    id: "CMP1020",
    citizenId: "CIT_1001",
    citizenName: "Aanya Sharma",
    type: "Waste Not Collected",
    description: "Morning collection vehicle skipped Sector 4 street 2.",
    area: "Sector 4 Residential",
    ward: "Ward 08",
    date: "2026-07-27",
    time: "09:30 AM",
    status: "RESOLVED",
    rewardPoints: 20,
    evidenceImage: "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=600&q=80",
    timeline: [
      { step: "Submitted", date: "2026-07-27 09:30 AM", completed: true },
      { step: "Under Review", date: "2026-07-27 10:00 AM", completed: true },
      { step: "Verified", date: "2026-07-27 10:30 AM", completed: true },
      { step: "Resolved", date: "2026-07-27 02:15 PM", completed: true }
    ]
  },
  {
    id: "CMP1031",
    citizenId: "CIT_1002",
    citizenName: "Rohan Gupta",
    type: "Garbage Scattered",
    description: "Stray animals tore open waste bags near Metro Gate 3.",
    area: "Green Park Metro",
    ward: "Ward 12",
    date: "2026-07-29",
    time: "11:45 AM",
    status: "PENDING",
    rewardPoints: 0,
    evidenceImage: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80",
    timeline: [
      { step: "Submitted", date: "2026-07-29 11:45 AM", completed: true },
      { step: "Under Review", date: "--", completed: false },
      { step: "Verified", date: "--", completed: false },
      { step: "Resolved", date: "--", completed: false }
    ]
  }
];

export const INITIAL_REWARDS = [
  {
    id: "REW_101",
    title: "10% Discount on City Water Bill",
    pointsRequired: 500,
    category: "Utility Bill Credit",
    claimed: false,
    icon: "Droplets"
  },
  {
    id: "REW_102",
    title: "Free 1-Month Metro Pass",
    pointsRequired: 750,
    category: "Public Transport",
    claimed: false,
    icon: "Train"
  },
  {
    id: "REW_103",
    title: "₹200 Green Supermarket Voucher",
    pointsRequired: 300,
    category: "Shopping Voucher",
    claimed: true,
    claimedDate: "2026-07-15",
    icon: "ShoppingBag"
  }
];

export const DRIVER_REWARDS = [
  {
    id: "DREW_01",
    title: "Driver of the Month - July 2026",
    rewardText: "₹5,000 Bonus + Commendation Certificate",
    eligibleDriver: "D108",
    status: "Awarded"
  },
  {
    id: "DREW_02",
    title: "Zero Missed Collections Quarter 2",
    rewardText: "Eco-Hero Trophy + Fuel Voucher",
    eligibleDriver: "D102",
    status: "Pending Admin Approval"
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "N1",
    recipientRole: "citizen",
    title: "Waste Truck Approaching",
    message: "Vehicle T05 is 2.5 km away from Ward 08. Estimated arrival in 12 minutes.",
    time: "10 mins ago",
    read: false,
    type: "info"
  },
  {
    id: "N2",
    recipientRole: "citizen",
    title: "Complaint Verified (+20 Points)",
    message: "Your complaint CMP1024 was verified by City Admin. +20 Eco Points added to your wallet!",
    time: "45 mins ago",
    read: true,
    type: "success"
  },
  {
    id: "N3",
    recipientRole: "driver",
    title: "Priority Collection Assigned",
    message: "Bin B08 in Ward 08 is at 92% capacity (Predicted Full in 35 mins).",
    time: "15 mins ago",
    read: false,
    type: "warning"
  },
  {
    id: "N4",
    recipientRole: "admin",
    title: "Critical Bin Alert",
    message: "Bin B22 (Ward 08) exceeded 95% threshold.",
    time: "5 mins ago",
    read: false,
    type: "critical"
  }
];
