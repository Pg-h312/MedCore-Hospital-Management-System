
import React, { useEffect, useState } from "react";
import API from "../services/api";

const initialForm = {
  departmentName: "",
  description: "",
  headOfDepartment: "",
  location: "",
  contactNumber: "",
  status: "Active"
};

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const loadDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data.data || []);
    } catch {
      setMessage("Unable to load departments");
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/departments/${editingId}`, form);
        setMessage("Department updated successfully");
      } else {
        await API.post("/departments", form);
        setMessage("Department added successfully");
      }

      setForm(initialForm);
      setEditingId(null);
      await loadDepartments();
    } catch (error) {
      setMessage(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (department) => {
    setEditingId(department._id);
    setForm({
      departmentName: department.departmentName || "",
      description: department.description || "",
      headOfDepartment: department.headOfDepartment || "",
      location: department.location || "",
      contactNumber: department.contactNumber || "",
      status: department.status || "Active"
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this department?")) return;

    try {
      await API.delete(`/departments/${id}`);
      setMessage("Department deleted successfully");
      await loadDepartments();
    } catch {
      setMessage("Unable to delete department");
    }
  };

  const filtered = departments.filter((d) =>
    `${d.departmentName} ${d.headOfDepartment} ${d.location}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div>
          <h1>Department Management</h1>
          <p>Manage hospital departments</p>
        </div>
        <span className="appointment-count">
          Total: {departments.length}
        </span>
      </div>

      {message && (
        <div className="appointment-message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      <div className="appointment-form-card">
        <h2>{editingId ? "Edit Department" : "Add Department"}</h2>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <label>Department Name
            <input name="departmentName" value={form.departmentName}
              onChange={handleChange} placeholder="Cardiology" required />
          </label>

          <label>Head of Department
            <input name="headOfDepartment" value={form.headOfDepartment}
              onChange={handleChange} placeholder="Doctor name" />
          </label>

          <label>Location
            <input name="location" value={form.location}
              onChange={handleChange} placeholder="First Floor" />
          </label>

          <label>Contact Number
            <input name="contactNumber" value={form.contactNumber}
              onChange={handleChange} placeholder="Phone number" />
          </label>

          <label>Description
            <input name="description" value={form.description}
              onChange={handleChange} placeholder="Department details" />
          </label>

          <label>Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </label>

          <div className="appointment-actions">
            <button type="submit">
              {editingId ? "Update Department" : "Add Department"}
            </button>

            {editingId && (
              <button type="button" className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm(initialForm);
                }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading">
          <h2>All Departments</h2>
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search department..." />
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Department ID</th>
                <th>Name</th>
                <th>Head</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d._id}>
                  <td>{d.departmentId}</td>
                  <td>{d.departmentName}</td>
                  <td>{d.headOfDepartment || "-"}</td>
                  <td>{d.location || "-"}</td>
                  <td>{d.contactNumber || "-"}</td>
                  <td>{d.status}</td>
                  <td>
                    <button className="edit-btn"
                      onClick={() => handleEdit(d)}>Edit</button>
                    <button className="delete-btn"
                      onClick={() => handleDelete(d._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="7">No departments found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
