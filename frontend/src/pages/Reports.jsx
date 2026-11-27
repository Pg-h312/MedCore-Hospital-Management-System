
import { useEffect, useState } from "react";
import API from "../services/api";
import "../App.css";

function Reports() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await API.get("/reports/summary");
      setSummary(response.data.summary);
    } catch (err) {
      setError("Unable to load reports. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading Reports...</h2>;
  if (error) return <p>{error}</p>;
  if (!summary) return <p>No report data available.</p>;

  const reports = [
    ["Total Patients", summary.totalPatients],
    ["Total Appointments", summary.totalAppointments],
    ["Total Doctors", summary.totalDoctors],
    ["Total Beds", summary.totalBeds],
    ["Available Beds", summary.availableBeds],
    ["Occupied Beds", summary.occupiedBeds],
    ["Total Medicines", summary.totalMedicines],
    ["Total Staff", summary.totalStaff],
    ["Laboratory Tests", summary.totalLabTests],
    ["Current Admissions", summary.totalAdmissions],
    ["Total Bills", summary.totalBills]
  ];

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Hospital performance and financial overview</p>
        </div>
        <button onClick={fetchReports}>Refresh Reports</button>
      </div>

      <div className="dashboard-grid">
        {reports.map(([title, value]) => (
          <div className="dashboard-card" key={title}>
            <h3>{title}</h3>
            <h2>{value}</h2>
          </div>
        ))}
      </div>

      <div className="appointment-table-card">
        <h2>Financial Summary</h2>
        <table>
          <tbody>
            <tr>
              <td>Total Revenue</td>
              <td>₹{summary.totalRevenue.toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td>Collected Amount</td>
              <td>₹{summary.collectedAmount.toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td>Outstanding Amount</td>
              <td>₹{summary.outstandingAmount.toLocaleString("en-IN")}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
