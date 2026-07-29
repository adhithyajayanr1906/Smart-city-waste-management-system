import React, { useState } from "react";
import MobileFrame from "./components/mobile/MobileFrame";
import AdminSidebar from "./components/admin/AdminSidebar";
import AdminHeader from "./components/admin/AdminHeader";

// Common Pages
import WelcomeScreen from "./pages/common/WelcomeScreen";
import RoleSelectionScreen from "./pages/common/RoleSelectionScreen";

// Citizen Pages
import CitizenAuth from "./pages/citizen/CitizenAuth";
import CitizenDashboard from "./pages/citizen/CitizenDashboard";
import LiveTruckTracking from "./pages/citizen/LiveTruckTracking";
import RaiseComplaint from "./pages/citizen/RaiseComplaint";
import MyComplaints from "./pages/citizen/MyComplaints";
import ComplaintDetails from "./pages/citizen/ComplaintDetails";
import CitizenRewards from "./pages/citizen/CitizenRewards";
import CitizenProfile from "./pages/citizen/CitizenProfile";

// Driver Pages
import DriverAuth from "./pages/driver/DriverAuth";
import DriverDashboard from "./pages/driver/DriverDashboard";
import PriorityBins from "./pages/driver/PriorityBins";
import DriverNavigation from "./pages/driver/DriverNavigation";
import VehicleStatus from "./pages/driver/VehicleStatus";
import DriverPerformance from "./pages/driver/DriverPerformance";

// Admin Pages
import AdminAuth from "./pages/admin/AdminAuth";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBinMonitoring from "./pages/admin/AdminBinMonitoring";
import AdminVehicleMonitoring from "./pages/admin/AdminVehicleMonitoring";
import AdminDriverMonitoring from "./pages/admin/AdminDriverMonitoring";
import AdminComplaintManagement from "./pages/admin/AdminComplaintManagement";
import AdminRewardsManagement from "./pages/admin/AdminRewardsManagement";
import AdminLiveCityMap from "./pages/admin/AdminLiveCityMap";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminSettings from "./pages/admin/AdminSettings";

export function App() {
  // Primary Active View Mode: 'welcome' | 'roles' | 'citizen' | 'driver' | 'admin'
  const [viewMode, setViewMode] = useState("welcome");

  // Auth States (Frontend Mock)
  const [citizenLoggedIn, setCitizenLoggedIn] = useState(true);
  const [driverLoggedIn, setDriverLoggedIn] = useState(true);
  const [adminLoggedIn, setAdminLoggedIn] = useState(true);

  // Sub-Tab States
  const [citizenTab, setCitizenTab] = useState("home"); // 'home'|'map'|'report'|'my-complaints'|'complaint-details'|'rewards'|'profile'
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);

  const [driverTab, setDriverTab] = useState("home"); // 'home'|'priority'|'route'|'vehicle'|'profile'
  const [selectedNavBin, setSelectedNavBin] = useState(null);

  const [adminTab, setAdminTab] = useState("dashboard"); // 'dashboard'|'live-map'|'bins'|'vehicles'|'drivers'|'complaints'|'citizen-rewards'|'driver-rewards'|'analytics'|'settings'
  const [adminSearch, setAdminSearch] = useState("");

  // Handler for Role Switcher Bar
  const handleSwitchRoleView = (newView) => {
    setViewMode(newView);
  };

  // 1. WELCOME SCREEN
  if (viewMode === "welcome") {
    return (
      <MobileFrame activeRoleView="welcome" onSwitchRoleView={handleSwitchRoleView}>
        <WelcomeScreen onGetStarted={() => setViewMode("roles")} />
      </MobileFrame>
    );
  }

  // 2. ROLE SELECTION SCREEN
  if (viewMode === "roles") {
    return (
      <MobileFrame activeRoleView="roles" onSwitchRoleView={handleSwitchRoleView}>
        <RoleSelectionScreen
          onSelectRole={(role) => {
            if (role === "admin") setViewMode("admin");
            else setViewMode(role);
          }}
        />
      </MobileFrame>
    );
  }

  // 3. CITIZEN MOBILE INTERFACE
  if (viewMode === "citizen") {
    if (!citizenLoggedIn) {
      return (
        <MobileFrame role="citizen" activeRoleView="citizen" onSwitchRoleView={handleSwitchRoleView}>
          <CitizenAuth onLoginSuccess={() => setCitizenLoggedIn(true)} />
        </MobileFrame>
      );
    }

    return (
      <MobileFrame
        role="citizen"
        activeTab={citizenTab === "my-complaints" || citizenTab === "complaint-details" ? "report" : citizenTab}
        onTabChange={(t) => setCitizenTab(t)}
        activeRoleView="citizen"
        onSwitchRoleView={handleSwitchRoleView}
      >
        {citizenTab === "home" && (
          <CitizenDashboard
            onNavigate={(screen) => {
              if (screen === "map") setCitizenTab("map");
              else if (screen === "report") setCitizenTab("report");
              else if (screen === "my-complaints") setCitizenTab("my-complaints");
              else if (screen === "rewards") setCitizenTab("rewards");
              else if (screen === "profile") setCitizenTab("profile");
            }}
          />
        )}

        {citizenTab === "map" && <LiveTruckTracking onBack={() => setCitizenTab("home")} />}

        {citizenTab === "report" && (
          <RaiseComplaint
            onBack={() => setCitizenTab("home")}
            onComplaintSubmitted={() => setCitizenTab("my-complaints")}
          />
        )}

        {citizenTab === "my-complaints" && (
          <MyComplaints
            onBack={() => setCitizenTab("home")}
            onSelectComplaint={(id) => {
              setSelectedComplaintId(id);
              setCitizenTab("complaint-details");
            }}
          />
        )}

        {citizenTab === "complaint-details" && (
          <ComplaintDetails
            complaintId={selectedComplaintId}
            onBack={() => setCitizenTab("my-complaints")}
          />
        )}

        {citizenTab === "rewards" && <CitizenRewards onBack={() => setCitizenTab("home")} />}

        {citizenTab === "profile" && <CitizenProfile onLogout={() => setCitizenLoggedIn(false)} />}
      </MobileFrame>
    );
  }

  // 4. DRIVER MOBILE INTERFACE
  if (viewMode === "driver") {
    if (!driverLoggedIn) {
      return (
        <MobileFrame role="driver" activeRoleView="driver" onSwitchRoleView={handleSwitchRoleView}>
          <DriverAuth onLoginSuccess={() => setDriverLoggedIn(true)} />
        </MobileFrame>
      );
    }

    return (
      <MobileFrame
        role="driver"
        activeTab={driverTab}
        onTabChange={(t) => setDriverTab(t)}
        activeRoleView="driver"
        onSwitchRoleView={handleSwitchRoleView}
      >
        {driverTab === "home" && (
          <DriverDashboard
            onNavigate={(screen) => {
              if (screen === "route") setDriverTab("route");
              else if (screen === "priority") setDriverTab("priority");
              else if (screen === "vehicle") setDriverTab("vehicle");
            }}
          />
        )}

        {driverTab === "priority" && (
          <PriorityBins
            onBack={() => setDriverTab("home")}
            onNavigateToBin={(bin) => {
              setSelectedNavBin(bin);
              setDriverTab("route");
            }}
          />
        )}

        {driverTab === "route" && (
          <DriverNavigation
            selectedBin={selectedNavBin}
            onBack={() => setDriverTab("home")}
          />
        )}

        {driverTab === "vehicle" && <VehicleStatus onBack={() => setDriverTab("home")} />}

        {driverTab === "profile" && (
          <DriverPerformance onBack={() => setDriverTab("home")} onLogout={() => setDriverLoggedIn(false)} />
        )}
      </MobileFrame>
    );
  }

  // 5. ADMINISTRATOR WEB CONTROL CENTER DASHBOARD
  if (viewMode === "admin") {
    if (!adminLoggedIn) {
      return <AdminAuth onLoginSuccess={() => setAdminLoggedIn(true)} />;
    }

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
        {/* Admin Sidebar Navigation */}
        <AdminSidebar
          activeTab={adminTab}
          onSelectTab={(t) => setAdminTab(t)}
          onLogout={() => setAdminLoggedIn(false)}
        />

        {/* Main Content Workspace */}
        <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
          <AdminHeader
            title={
              adminTab === "dashboard"
                ? "City Operations Command Center"
                : adminTab === "live-map"
                ? "Live City GIS Monitoring"
                : adminTab === "bins"
                ? "City Smart Bin Telemetry"
                : adminTab === "vehicles"
                ? "Fleet Vehicles & Maintenance"
                : adminTab === "drivers"
                ? "Driver Operations Roster"
                : adminTab === "complaints"
                ? "Citizen Complaints & Verification Queue"
                : adminTab === "citizen-rewards"
                ? "Citizen Eco Rewards Ledger"
                : adminTab === "driver-rewards"
                ? "Driver Recognition & Rewards"
                : adminTab === "analytics"
                ? "Smart City Waste Management Analytics"
                : "System Settings"
            }
            subtitle="Municipal Urban Infrastructure Platform v2.0"
            onSwitchToMobile={() => setViewMode("citizen")}
            onSearch={(val) => setAdminSearch(val)}
            searchValue={adminSearch}
          />

          <main className="flex-1 p-6 overflow-y-auto">
            {adminTab === "dashboard" && <AdminDashboard onNavigate={(tab) => setAdminTab(tab)} />}
            {adminTab === "live-map" && <AdminLiveCityMap />}
            {adminTab === "bins" && <AdminBinMonitoring />}
            {adminTab === "vehicles" && <AdminVehicleMonitoring />}
            {adminTab === "drivers" && <AdminDriverMonitoring />}
            {adminTab === "complaints" && <AdminComplaintManagement />}
            {adminTab === "citizen-rewards" && <AdminRewardsManagement />}
            {adminTab === "driver-rewards" && <AdminRewardsManagement />}
            {adminTab === "analytics" && <AdminAnalytics />}
            {adminTab === "settings" && <AdminSettings />}
          </main>
        </div>
      </div>
    );
  }

  return null;
}

export default App;
