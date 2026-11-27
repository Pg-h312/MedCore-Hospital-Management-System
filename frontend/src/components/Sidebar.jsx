
import React from "react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: "📊", path: "/" },
  { name: "Patients", icon: "👥", path: "/patients" },
  { name: "Appointments", icon: "📅", path: "/appointments" },
  { name: "Doctors", icon: "👨‍⚕️", path: "/doctors" },
  { name: "Departments", icon: "🏥", path: "/departments" },
  { name: "Beds & Wards", icon: "🛏️", path: "/beds" },
  { name: "Pharmacy", icon: "💊", path: "/pharmacy" },
  { name: "Billing", icon: "💳", path: "/billing" },
  { name: "Reports", icon: "📈", path: "/reports" },
  { name: "Laboratory", icon: "🧪", path: "/laboratory" },
  { name: "Inpatients", icon: "🏨", path: "/inpatients" },
  { name: "Staff", icon: "👨‍💼", path: "/staff" },
  { name: "AI Assistant", icon: "🤖", path: "/ai-assistant" }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>✚</span>
        <div>
          <h2>MedCore</h2>
          <p>Hospital Management</p>
        </div>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <p>MedCore Hospital</p>
        <span>Admin Panel v1.0</span>
      </div>
    </aside>
  );
}

export default Sidebar;
