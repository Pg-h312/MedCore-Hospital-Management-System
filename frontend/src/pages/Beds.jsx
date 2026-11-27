
import React, { useEffect, useState } from "react";
import API from "../services/api";

const initial = {
  bedNumber: "", wardName: "", bedType: "General",
  floor: "", dailyCharge: 0, status: "Available", patient: ""
};

export default function Beds() {
  const [beds, setBeds] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(initial);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const [b, p] = await Promise.all([
        API.get("/beds"), API.get("/patients")
      ]);
      setBeds(b.data.data || []);
      setPatients(p.data.data || []);
    } catch {
      setMessage("Unable to load beds or patients");
    }
  };

  useEffect(() => { load(); }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        dailyCharge: Number(form.dailyCharge),
        patient: form.patient || null
      };
      if (editId) await API.put(`/beds/${editId}`, payload);
      else await API.post("/beds", payload);

      setMessage("Bed saved successfully");
      setForm(initial);
      setEditId(null);
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Save failed");
    }
  };

  const edit = b => {
    setEditId(b._id);
    setForm({
      bedNumber: b.bedNumber,
      wardName: b.wardName,
      bedType: b.bedType,
      floor: b.floor,
      dailyCharge: b.dailyCharge,
      status: b.status,
      patient: b.patient?._id || ""
    });
  };

  const remove = async id => {
    if (!window.confirm("Delete this bed?")) return;
    try {
      await API.delete(`/beds/${id}`);
      setMessage("Bed deleted");
      await load();
    } catch {
      setMessage("Delete failed");
    }
  };

  const filtered = beds.filter(b =>
    `${b.bedNumber} ${b.wardName} ${b.bedType} ${b.status}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div><h1>Bed & Ward Management</h1><p>Manage hospital beds and allocation</p></div>
        <span className="appointment-count">Total Beds: {beds.length}</span>
      </div>

      {message && <div className="appointment-message">{message}
        <button onClick={() => setMessage("")}>×</button></div>}

      <div className="appointment-form-card">
        <h2>{editId ? "Update Bed" : "Add New Bed"}</h2>
        <form className="appointment-form" onSubmit={submit}>
          <label>Bed Number<input name="bedNumber" value={form.bedNumber} onChange={change} required /></label>
          <label>Ward Name<input name="wardName" value={form.wardName} onChange={change} required /></label>
          <label>Bed Type<select name="bedType" value={form.bedType} onChange={change}>
            {["General", "Private", "ICU", "Emergency"].map(x => <option key={x}>{x}</option>)}
          </select></label>
          <label>Floor<input name="floor" value={form.floor} onChange={change} required /></label>
          <label>Daily Charge<input type="number" min="0" name="dailyCharge" value={form.dailyCharge} onChange={change} /></label>
          <label>Status<select name="status" value={form.status} onChange={change}>
            {["Available", "Occupied", "Maintenance"].map(x => <option key={x}>{x}</option>)}
          </select></label>
          <label>Assign Patient<select name="patient" value={form.patient} onChange={change}>
            <option value="">No patient</option>
            {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
          </select></label>
          <div className="appointment-actions">
            <button type="submit">{editId ? "Update Bed" : "Add Bed"}</button>
            {editId && <button type="button" className="cancel-btn" onClick={() => {setEditId(null);setForm(initial);}}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading"><h2>Bed Records</h2>
          <input placeholder="Search beds..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="table-scroll"><table>
          <thead><tr><th>Bed</th><th>Ward</th><th>Type</th><th>Floor</th><th>Charge</th><th>Patient</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(b => <tr key={b._id}>
            <td>{b.bedNumber}</td><td>{b.wardName}</td><td>{b.bedType}</td>
            <td>{b.floor}</td><td>₹{b.dailyCharge}</td>
            <td>{b.patient?.fullName || "-"}</td><td>{b.status}</td>
            <td><button className="edit-btn" onClick={() => edit(b)}>Edit</button>
              <button className="delete-btn" onClick={() => remove(b._id)}>Delete</button></td>
          </tr>)}
          {filtered.length === 0 && <tr><td colSpan="8">No beds found</td></tr>}</tbody>
        </table></div>
      </div>
    </div>
  );
}
