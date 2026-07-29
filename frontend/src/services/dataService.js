/**
 * Reactive Mock Data Service
 * Manages in-memory state for Bins, Vehicles, Drivers, Complaints, Rewards, Notifications
 */
import {
  INITIAL_BINS,
  INITIAL_VEHICLES,
  INITIAL_DRIVERS,
  INITIAL_CITIZENS,
  INITIAL_COMPLAINTS,
  INITIAL_REWARDS,
  DRIVER_REWARDS,
  INITIAL_NOTIFICATIONS
} from "../mock/mockData";

class DataService {
  constructor() {
    this.bins = [...INITIAL_BINS];
    this.vehicles = [...INITIAL_VEHICLES];
    this.drivers = [...INITIAL_DRIVERS];
    this.citizen = { ...INITIAL_CITIZENS[0] };
    this.complaints = [...INITIAL_COMPLAINTS];
    this.citizenRewards = [...INITIAL_REWARDS];
    this.driverRewards = [...DRIVER_REWARDS];
    this.notifications = [...INITIAL_NOTIFICATIONS];

    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((listener) => listener());
  }

  // --- BINS ---
  getBins() {
    return this.bins;
  }

  getBinById(id) {
    return this.bins.find((b) => b.id === id);
  }

  collectBin(binId, collectedCapacityPercent = 50) {
    this.bins = this.bins.map((b) => {
      if (b.id === binId) {
        return {
          ...b,
          fillLevel: 5,
          predictedFullTime: "8 hours",
          priority: "NORMAL",
          lastCollected: new Date().toISOString().replace("T", " ").substring(0, 16)
        };
      }
      return b;
    });

    // Also update driver vehicle capacity
    this.vehicles = this.vehicles.map((v) => {
      if (v.driverId === "D102" || v.id === "T01") {
        const newCap = Math.min(100, v.capacity + 15);
        return {
          ...v,
          capacity: newCap,
          status: newCap >= 100 ? "Full" : "Collecting",
          overallStatus: newCap >= 100 ? "FULL - DISPOSAL NEEDED" : "READY"
        };
      }
      return v;
    });

    // Update driver performance counter
    this.drivers = this.drivers.map((d) => {
      if (d.id === "D102") {
        return {
          ...d,
          collectionsCompleted: d.collectionsCompleted + 1,
          performancePoints: d.performancePoints + 15
        };
      }
      return d;
    });

    // Notification
    this.addNotification({
      recipientRole: "driver",
      title: "Bin Collected Successfully",
      message: `Bin ${binId} marked clean. +15 Performance Points added.`,
      type: "success"
    });

    this.notify();
  }

  // --- VEHICLES ---
  getVehicles() {
    return this.vehicles;
  }

  getVehicleById(id) {
    return this.vehicles.find((v) => v.id === id);
  }

  reportVehicleProblem(vehicleId, issueType, description) {
    this.vehicles = this.vehicles.map((v) => {
      if (v.id === vehicleId) {
        return {
          ...v,
          status: "Breakdown",
          overallStatus: "ISSUE REPORTED",
          engineCondition: `Fault: ${issueType}`
        };
      }
      return v;
    });

    this.addNotification({
      recipientRole: "admin",
      title: "Vehicle Issue Alert",
      message: `Vehicle ${vehicleId} reported ${issueType}: "${description}"`,
      type: "critical"
    });

    this.notify();
  }

  // --- DRIVERS ---
  getDrivers() {
    return this.drivers;
  }

  getDriverById(id) {
    return this.drivers.find((d) => d.id === id);
  }

  // --- CITIZEN & COMPLAINTS ---
  getCitizen() {
    return this.citizen;
  }

  getComplaints() {
    return this.complaints;
  }

  getComplaintById(id) {
    return this.complaints.find((c) => c.id === id);
  }

  submitComplaint(complaintData) {
    const newId = `CMP${Math.floor(1000 + Math.random() * 9000)}`;
    const newComplaint = {
      id: newId,
      citizenId: this.citizen.id,
      citizenName: this.citizen.name,
      type: complaintData.type,
      description: complaintData.description,
      area: complaintData.area || "Ward 08 Central",
      ward: complaintData.ward || "Ward 08",
      date: new Date().toISOString().substring(0, 10),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "PENDING",
      rewardPoints: 0,
      evidenceImage: complaintData.evidenceImage || "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80",
      timeline: [
        { step: "Submitted", date: `${new Date().toISOString().substring(0, 10)} ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`, completed: true },
        { step: "Under Review", date: "--", completed: false },
        { step: "Verified", date: "--", completed: false },
        { step: "Resolved", date: "--", completed: false }
      ]
    };

    this.complaints = [newComplaint, ...this.complaints];

    this.addNotification({
      recipientRole: "admin",
      title: "New Citizen Complaint",
      message: `${newId} (${complaintData.type}) reported in ${complaintData.ward}.`,
      type: "info"
    });

    this.notify();
    return newComplaint;
  }

  updateComplaintStatus(complaintId, newStatus) {
    const nowStr = `${new Date().toISOString().substring(0, 10)} ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;

    this.complaints = this.complaints.map((c) => {
      if (c.id === complaintId) {
        let points = c.rewardPoints;
        const updatedTimeline = c.timeline.map((item) => {
          if (item.step === "Under Review" && (newStatus === "UNDER_REVIEW" || newStatus === "VERIFIED" || newStatus === "RESOLVED")) {
            return { ...item, completed: true, date: item.date === "--" ? nowStr : item.date };
          }
          if (item.step === "Verified" && (newStatus === "VERIFIED" || newStatus === "RESOLVED")) {
            return { ...item, completed: true, date: item.date === "--" ? nowStr : item.date };
          }
          if (item.step === "Resolved" && newStatus === "RESOLVED") {
            return { ...item, completed: true, date: nowStr };
          }
          return item;
        });

        // Award points if VERIFIED for the first time
        if (newStatus === "VERIFIED" && c.status !== "VERIFIED" && c.status !== "RESOLVED") {
          points = 20;
          this.citizen.ecoPoints += 20;
          this.citizen.validComplaints += 1;

          this.addNotification({
            recipientRole: "citizen",
            title: "Complaint Verified (+20 Eco Points!)",
            message: `Your complaint ${c.id} was verified genuine. 20 Eco Points added to your balance!`,
            type: "success"
          });
        }

        return {
          ...c,
          status: newStatus,
          rewardPoints: points,
          timeline: updatedTimeline
        };
      }
      return c;
    });

    this.notify();
  }

  // --- REWARDS ---
  getCitizenRewards() {
    return this.citizenRewards;
  }

  claimReward(rewardId) {
    const r = this.citizenRewards.find((x) => x.id === rewardId);
    if (!r) return { success: false, message: "Reward not found" };

    if (this.citizen.ecoPoints < r.pointsRequired) {
      return { success: false, message: `Insufficient Eco Points. You need ${r.pointsRequired} points.` };
    }

    this.citizen.ecoPoints -= r.pointsRequired;
    this.citizenRewards = this.citizenRewards.map((x) => (x.id === rewardId ? { ...x, claimed: true, claimedDate: new Date().toISOString().substring(0, 10) } : x));

    this.addNotification({
      recipientRole: "citizen",
      title: "Reward Claimed!",
      message: `You successfully redeemed "${r.title}".`,
      type: "success"
    });

    this.notify();
    return { success: true, message: `Voucher redeemed successfully!` };
  }

  // --- NOTIFICATIONS ---
  getNotifications(role) {
    if (!role) return this.notifications;
    return this.notifications.filter((n) => n.recipientRole === role || n.recipientRole === "all");
  }

  addNotification(n) {
    const newN = {
      id: `N_${Date.now()}`,
      time: "Just now",
      read: false,
      ...n
    };
    this.notifications = [newN, ...this.notifications];
  }
}

export const dataService = new DataService();
