
import React, { useEffect, useState } from "react";
import API from "../services/api";

const emptyForm = {
  fullName: "",
  specialization: "",
  department: "",
  phone: "",
  email: "",
  experience: "",
  consultationFee: "",
  availability: "Available"
};

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const loadDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data.data || []);
    } catch {
      setMessage("Could not load doctors. Check backend.");
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        experience: Number(form.experience),
        consultationFee: Number(form.consultationFee)
      };

      if (editingId) {
        await API.put(`/doctors/${editingId}`, payload);
        setMessage("Doctor updated successfully");
      } else {
        await API.post("/doctors", payload);
        setMessage("Doctor added successfully");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadDoctors();
    } catch (error) {
      setMessage(error.response?.data?.message || "Operation failed");
    }
  };

  const edit = (doctor) => {
    setEditingId(doctor._id);
    setForm({
      fullName: doctor.fullName || "",
      specialization: doctor.specialization || "",
      department: doctor.department || "",
      phone: doctor.phone || "",
      email: doctor.email || "",
      experience: doctor.experience ?? "",
      consultationFee: doctor.consultationFee ?? "",
      availability: doctor.availability || "Available"
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;
    try {
      await API.delete(`/doctors/${id}`);
      setMessage("Doctor deleted successfully");
      await loadDoctors();
    } catch {
      setMessage("Could not delete doctor");
    }
  };

  const filtered = doctors.filter((d) =>
    `${d.fullName} ${d.specialization} ${d.department}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div>
          <h1>Doctor Management</h1>
          <p>Add and manage hospital doctors</p>
        </div>
        <span className="appointment-count">
          Total Doctors: {doctors.length}
        </span>
      </div>

      {message && (
        <div className="appointment-message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      <div className="appointment-form-card">
        <h2>{editingId ? "Edit Doctor" : "Add New Doctor"}</h2>

        <form className="appointment-form" onSubmit={submit}>
          <label>Full Name
            <input name="fullName" value={form.fullName}
              onChange={change} placeholder="Dr. Full Name" required />
          </label>

          <label>Specialization
            <input name="specialization" value={form.specialization}
              onChange={change} placeholder="Cardiologist" required />
          </label>

          <label>Department
            <input name="department" value={form.department}
              onChange={change} placeholder="Cardiology" required />
          </label>

          <label>Phone
            <input name="phone" value={form.phone}
              onChange={change} placeholder="Phone number" required />
          </label>

          <label>Email
            <input type="email" name="email" value={form.email}
              onChange={change} placeholder="doctor@example.com" />
          </label>

          <label>Experience (years)
            <input type="number" min="0" name="experience"
              value={form.experience} onChange={change} required />
          </label>

          <label>Consultation Fee
            <input type="number" min="0" name="consultationFee"
              value={form.consultationFee} onChange={change} required />
          </label>

          <label>Availability
            <select name="availability" value={form.availability} onChange={change}>
              <option>Available</option>
              <option>Unavailable</option>
            </select>
          </label>

          <div className="appointment-actions">
            <button type="submit">
              {editingId ? "Update Doctor" : "Add Doctor"}
            </button>
            {editingId && (
              <button type="button" className="cancel-btn"
                onClick={() => { setEditingId(null); setForm(emptyForm); }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading">
          <h2>Doctors List</h2>
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctor or department..." />
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Doctor ID</th>
                <th>Name</th>
                <th>Specialization</th>
                <th>Department</th>
                <th>Phone</th>
                <th>Experience</th>
                <th>Fee</th>
                <th>Availability</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d._id}>
                  <td>{d.doctorId}</td>
                  <td>{d.fullName}</td>
                  <td>{d.specialization}</td>
                  <td>{d.department}</td>
                  <td>{d.phone}</td>
                  <td>{d.experience} years</td>
                  <td>₹{d.consultationFee}</td>
                  <td>{d.availability}</td>
                  <td>
                    <button className="edit-btn" onClick={() => edit(d)}>Edit</button>
                    <button className="delete-btn" onClick={() => remove(d._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="9">No doctors found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
