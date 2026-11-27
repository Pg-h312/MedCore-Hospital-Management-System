
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    patient: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    status: "Scheduled"
  });

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const [appointmentRes, patientRes] = await Promise.all([
        API.get("/appointments"),
        API.get("/patients")
      ]);

      setAppointments(appointmentRes.data.data || []);
      setPatients(patientRes.data.data || []);
    } catch (error) {
      setMessage("Unable to load data. Check backend and MongoDB.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/appointments/${editingId}`, form);
        setMessage("Appointment updated successfully!");
      } else {
        await API.post("/appointments", form);
        setMessage("Appointment added successfully!");
      }

      setForm({
        patient: "",
        doctorName: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: "",
        status: "Scheduled"
      });

      setEditingId(null);
      loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (appointment) => {
    setEditingId(appointment._id);

    setForm({
      patient: appointment.patient?._id || "",
      doctorName: appointment.doctorName,
      appointmentDate: appointment.appointmentDate
        ? new Date(appointment.appointmentDate).toISOString().slice(0, 10)
        : "",
      appointmentTime: appointment.appointmentTime,
      reason: appointment.reason || "",
      status: appointment.status
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;

    try {
      await API.delete(`/appointments/${id}`);
      setMessage("Appointment deleted successfully!");
      loadData();
    } catch (error) {
      setMessage("Unable to delete appointment");
    }
  };

  const filteredAppointments = appointments.filter((item) =>
    `${item.patient?.fullName || ""} ${item.doctorName} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div>
          <h1>Appointment Management</h1>
          <p>Schedule and manage hospital appointments</p>
        </div>
        <span className="appointment-count">
          Total: {appointments.length}
        </span>
      </div>

      {message && (
        <div className="appointment-message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      <div className="appointment-form-card">
        <h2>{editingId ? "Update Appointment" : "Book New Appointment"}</h2>

        <form onSubmit={handleSubmit} className="appointment-form">
          <label>
            Select Patient
            <select
              name="patient"
              value={form.patient}
              onChange={handleChange}
              required
            >
              <option value="">Choose patient</option>
              {patients.map((patient) => (
                <option key={patient._id} value={patient._id}>
                  {patient.fullName} ({patient.patientId})
                </option>
              ))}
            </select>
          </label>

          <label>
            Doctor Name
            <input
              name="doctorName"
              value={form.doctorName}
              onChange={handleChange}
              placeholder="Enter doctor name"
              required
            />
          </label>

          <label>
            Appointment Date
            <input
              type="date"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Appointment Time
            <input
              type="time"
              name="appointmentTime"
              value={form.appointmentTime}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Reason for Visit
            <input
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Enter reason"
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Scheduled</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </label>

          <div className="appointment-actions">
            <button type="submit">
              {editingId ? "Update Appointment" : "Book Appointment"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm({
                    patient: "",
                    doctorName: "",
                    appointmentDate: "",
                    appointmentTime: "",
                    reason: "",
                    status: "Scheduled"
                  });
                }}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading">
          <h2>All Appointments</h2>
          <input
            placeholder="Search patient, doctor or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((item) => (
                <tr key={item._id}>
                  <td>{item.patient?.fullName || "Unknown"}</td>
                  <td>{item.doctorName}</td>
                  <td>
                    {new Date(item.appointmentDate).toLocaleDateString()}
                  </td>
                  <td>{item.appointmentTime}</td>
                  <td>{item.reason || "-"}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan="7">No appointments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Appointments;
