
import React, { useEffect, useState } from "react";
import API from "../services/api";

const initial = {
  fullName: "", role: "", department: "",
  phone: "", email: "", salary: 0,
  joiningDate: "", status: "Active"
};

export default function Staff() {
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState(initial);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const r = await API.get("/staff");
      setStaff(r.data.data || []);
    } catch {
      setMessage("Unable to load staff");
    }
  };

  useEffect(() => { load(); }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      const payload = { ...form, salary: Number(form.salary) };
      if (editId) await API.put(`/staff/${editId}`, payload);
      else await API.post("/staff", payload);
      setForm(initial);
      setEditId(null);
      setMessage("Staff record saved");
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Save failed");
    }
  };

  const edit = s => {
    setEditId(s._id);
    setForm({
      ...s,
      joiningDate: s.joiningDate ? s.joiningDate.slice(0, 10) : ""
    });
  };

  const remove = async id => {
    if (!window.confirm("Delete this staff member?")) return;
    try {
      await API.delete(`/staff/${id}`);
      setMessage("Staff deleted");
      await load();
    } catch {
      setMessage("Delete failed");
    }
  };

  const filtered = staff.filter(s =>
    `${s.fullName} ${s.role} ${s.department} ${s.employeeId}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div><h1>Staff Management</h1><p>Manage hospital employees</p></div>
        <span className="appointment-count">Total Staff: {staff.length}</span>
      </div>

      {message && <div className="appointment-message">{message}
        <button onClick={() => setMessage("")}>×</button></div>}

      <div className="appointment-form-card">
        <h2>{editId ? "Update Staff" : "Add New Staff"}</h2>
        <form className="appointment-form" onSubmit={submit}>
          <label>Full Name<input name="fullName" value={form.fullName} onChange={change} required /></label>
          <label>Role<input name="role" value={form.role} onChange={change} placeholder="Nurse / Receptionist" required /></label>
          <label>Department<input name="department" value={form.department} onChange={change} /></label>
          <label>Phone<input name="phone" value={form.phone} onChange={change} required /></label>
          <label>Email<input type="email" name="email" value={form.email} onChange={change} /></label>
          <label>Salary<input type="number" min="0" name="salary" value={form.salary} onChange={change} /></label>
          <label>Joining Date<input type="date" name="joiningDate" value={form.joiningDate} onChange={change} /></label>
          <label>Status<select name="status" value={form.status} onChange={change}>
            <option>Active</option><option>Inactive</option>
          </select></label>
          <div className="appointment-actions">
            <button type="submit">{editId ? "Update Staff" : "Add Staff"}</button>
            {editId && <button type="button" className="cancel-btn" onClick={() => {setEditId(null);setForm(initial);}}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading"><h2>Employee Records</h2>
          <input placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="table-scroll"><table>
          <thead><tr><th>Employee ID</th><th>Name</th><th>Role</th><th>Department</th><th>Phone</th><th>Salary</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(s => <tr key={s._id}>
            <td>{s.employeeId}</td><td>{s.fullName}</td><td>{s.role}</td>
            <td>{s.department}</td><td>{s.phone}</td><td>₹{s.salary}</td><td>{s.status}</td>
            <td><button className="edit-btn" onClick={() => edit(s)}>Edit</button>
              <button className="delete-btn" onClick={() => remove(s._id)}>Delete</button></td>
          </tr>)}
          {filtered.length === 0 && <tr><td colSpan="8">No staff found</td></tr>}</tbody>
        </table></div>
      </div>
    </div>
  );
}
