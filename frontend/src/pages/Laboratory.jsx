
import React, { useEffect, useState } from "react";
import API from "../services/api";

const initial = {
  patient: "", testName: "", testCategory: "",
  testDate: "", result: "", normalRange: "",
  technician: "", price: 0, status: "Pending"
};

export default function Laboratory() {
  const [tests, setTests] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(initial);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const [t, p] = await Promise.all([
        API.get("/lab-tests"), API.get("/patients")
      ]);
      setTests(t.data.data || []);
      setPatients(p.data.data || []);
    } catch {
      setMessage("Unable to load laboratory data");
    }
  };

  useEffect(() => { load(); }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editId) await API.put(`/lab-tests/${editId}`, payload);
      else await API.post("/lab-tests", payload);

      setForm(initial);
      setEditId(null);
      setMessage("Lab test saved successfully");
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Save failed");
    }
  };

  const edit = t => {
    setEditId(t._id);
    setForm({
      ...t,
      patient: t.patient?._id || "",
      testDate: t.testDate ? t.testDate.slice(0, 10) : ""
    });
  };

  const remove = async id => {
    if (!window.confirm("Delete this lab test?")) return;
    try {
      await API.delete(`/lab-tests/${id}`);
      setMessage("Lab test deleted");
      await load();
    } catch {
      setMessage("Delete failed");
    }
  };

  const filtered = tests.filter(t =>
    `${t.patient?.fullName || ""} ${t.testName} ${t.status}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div><h1>Laboratory Management</h1><p>Manage patient lab tests and results</p></div>
        <span className="appointment-count">Total Tests: {tests.length}</span>
      </div>

      {message && <div className="appointment-message">{message}
        <button onClick={() => setMessage("")}>×</button></div>}

      <div className="appointment-form-card">
        <h2>{editId ? "Update Lab Test" : "Add Lab Test"}</h2>
        <form className="appointment-form" onSubmit={submit}>
          <label>Patient<select name="patient" value={form.patient} onChange={change} required>
            <option value="">Select patient</option>
            {patients.map(p => <option key={p._id} value={p._id}>{p.fullName} ({p.patientId})</option>)}
          </select></label>
          <label>Test Name<input name="testName" value={form.testName} onChange={change} required /></label>
          <label>Category<input name="testCategory" value={form.testCategory} onChange={change} /></label>
          <label>Test Date<input type="date" name="testDate" value={form.testDate} onChange={change} required /></label>
          <label>Technician<input name="technician" value={form.technician} onChange={change} /></label>
          <label>Price<input type="number" min="0" name="price" value={form.price} onChange={change} /></label>
          <label>Result<input name="result" value={form.result} onChange={change} placeholder="Enter verified result" /></label>
          <label>Reference Range<input name="normalRange" value={form.normalRange} onChange={change} /></label>
          <label>Status<select name="status" value={form.status} onChange={change}>
            {["Pending", "In Progress", "Completed"].map(x => <option key={x}>{x}</option>)}
          </select></label>
          <div className="appointment-actions">
            <button type="submit">{editId ? "Update Test" : "Add Test"}</button>
            {editId && <button type="button" className="cancel-btn" onClick={() => {setEditId(null);setForm(initial);}}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading"><h2>Laboratory Records</h2>
          <input placeholder="Search tests..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="table-scroll"><table>
          <thead><tr><th>Patient</th><th>Test</th><th>Date</th><th>Technician</th><th>Result</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(t => <tr key={t._id}>
            <td>{t.patient?.fullName || "Unknown"}</td><td>{t.testName}</td>
            <td>{new Date(t.testDate).toLocaleDateString()}</td>
            <td>{t.technician || "-"}</td><td>{t.result || "Pending"}</td><td>{t.status}</td>
            <td><button className="edit-btn" onClick={() => edit(t)}>Edit</button>
              <button className="delete-btn" onClick={() => remove(t._id)}>Delete</button></td>
          </tr>)}
          {filtered.length === 0 && <tr><td colSpan="7">No tests found</td></tr>}</tbody>
        </table></div>
      </div>
    </div>
  );
}
