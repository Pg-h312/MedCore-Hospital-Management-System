
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [summary, setSummary] = useState({});
  const [recentPatients, setRecentPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      // Dono APIs ko independently handle karo
      const [reportResult, patientResult] = await Promise.allSettled([
        API.get("/reports/summary"),
        API.get("/patients")
      ]);

      let errors = [];

      // Reports API response
      if (reportResult.status === "fulfilled") {
        const data = reportResult.value.data;

        console.log("REPORT API RESPONSE:", data);

        const reportData =
          data?.summary ||
          data?.data?.summary ||
          data?.data ||
          data;

        setSummary(reportData || {});
      } else {
        console.error("REPORT API ERROR:", reportResult.reason);
        errors.push(
          "Reports API: " +
          (reportResult.reason.response?.data?.message ||
           reportResult.reason.message)
        );
      }

      // Patients API response
      if (patientResult.status === "fulfilled") {
        const data = patientResult.value.data;

        console.log("PATIENT API RESPONSE:", data);

        const patients =
          Array.isArray(data) ? data :
          Array.isArray(data?.patients) ? data.patients :
          Array.isArray(data?.data?.patients) ? data.data.patients :
          Array.isArray(data?.data) ? data.data : [];

        setRecentPatients(patients.slice(-5).reverse());
      } else {
        console.error("PATIENT API ERROR:", patientResult.reason);
        errors.push(
          "Patients API: " +
          (patientResult.reason.response?.data?.message ||
           patientResult.reason.message)
        );
      }

      if (errors.length > 0) {
        setError(errors.join(" | "));
      }

    } catch (err) {
      console.error("Dashboard Error:", err);
      setError("Dashboard loading failed. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = [
    {
      title: "Total Patients",
      value: summary?.totalPatients ?? 0,
      icon: "👥",
      color: "#e8f1ff"
    },
    {
      title: "Appointments",
      value: summary?.totalAppointments ?? 0,
      icon: "📅",
      color: "#e5f8f2"
    },
    {
      title: "Total Doctors",
      value: summary?.totalDoctors ?? 0,
      icon: "👨‍⚕️",
      color: "#fff2df"
    },
    {
      title: "Available Beds",
      value: summary?.availableBeds ?? 0,
      icon: "🛏️",
      color: "#f2eaff"
    }
  ];

  const modules = [
    { name: "Patient Management", icon: "👥", path: "/patients" },
    { name: "Appointment Management", icon: "📅", path: "/appointments" },
    { name: "Doctor Management", icon: "👨‍⚕️", path: "/doctors" },
    { name: "Department Management", icon: "🏥", path: "/departments" },
    { name: "Bed & Ward Management", icon: "🛏️", path: "/beds" },
    { name: "Pharmacy Management", icon: "💊", path: "/pharmacy" },
    { name: "Billing & Payments", icon: "💳", path: "/billing" },
    { name: "Reports & Analytics", icon: "📊", path: "/reports" },
    { name: "Laboratory Management", icon: "🧪", path: "/laboratory" },
    { name: "Inpatient & Discharge", icon: "🏨", path: "/inpatients" },
    { name: "Staff Management", icon: "👨‍💼", path: "/staff" },
    { name: "AI Hospital Assistant", icon: "🤖", path: "/ai-assistant" }
  ];

  if (loading) {
    return (
      <div className="dashboard">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>Hospital Dashboard</h1>
          <p>Welcome to MedCore Hospital Management System</p>
        </div>

        <div className="dashboard-date">
          📅 {new Date().toLocaleDateString()}
        </div>
      </div>

      {error && (
        <div className="appointment-message">
          {error}
          <button onClick={fetchDashboard}>Retry</button>
        </div>
      )}

      <div className="stats-grid">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <div
              className="stat-icon"
              style={{ background: item.color }}
            >
              {item.icon}
            </div>
            <div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>

              {item.title === "Available Beds" && (
                <span>{summary?.occupiedBeds ?? 0} occupied</span>
              )}
              {item.title === "Total Patients" && (
                <span>Live patient records</span>
              )}
              {item.title === "Appointments" && (
                <span>All appointments</span>
              )}
              {item.title === "Total Doctors" && (
                <span>Registered doctors</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Hospital Management Modules</h2>
          <p>Access all hospital operations from one place</p>
        </div>

        <div className="modules-grid">
          {modules.map((module) => (
            <Link
              to={module.path}
              className="module-card"
              key={module.name}
            >
              <div className="module-icon">{module.icon}</div>
              <h3>{module.name}</h3>
              <span className="module-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Recent Patients</h2>
          <Link to="/patients">View All Patients →</Link>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Patient Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentPatients.length > 0 ? (
                recentPatients.map((patient) => (
                  <tr key={patient._id || patient.patientId}>
                    <td>{patient.patientId || "-"}</td>
                    <td>{patient.fullName || "-"}</td>
                    <td>{patient.age ?? "-"}</td>
                    <td>{patient.gender || "-"}</td>
                    <td>
                      <span className="status-badge">
                        {patient.status || "Registered"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No patient records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <Link to="/patients" className="quick-btn">
            + Add Patient
          </Link>
          <Link to="/appointments" className="quick-btn">
            + Book Appointment
          </Link>
          <Link to="/doctors" className="quick-btn">
            + Add Doctor
          </Link>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Financial Overview</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: "#e5f8f2" }}>
              💰
            </div>
            <div>
              <p>Total Revenue</p>
              <h2>
                ₹{(summary?.totalRevenue ?? 0).toLocaleString("en-IN")}
              </h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: "#e8f1ff" }}>
              💳
            </div>
            <div>
              <p>Collected Amount</p>
              <h2>
                ₹{(summary?.collectedAmount ?? 0).toLocaleString("en-IN")}
              </h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: "#fff2df" }}>
              📄
            </div>
            <div>
              <p>Outstanding Amount</p>
              <h2>
                ₹{(summary?.outstandingAmount ?? 0).toLocaleString("en-IN")}
              </h2>
            </div>
          </div>
        </div>
      </section>

      <div className="dashboard-refresh">
        <button onClick={fetchDashboard}>
          🔄 Refresh Dashboard
        </button>
      </div>

      <footer className="dashboard-footer">
        © {new Date().getFullYear()} MedCore Hospital. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Dashboard;

