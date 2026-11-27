
import React, { useEffect, useState } from "react";
import API from "../services/api";

const initial = {
  patient: "", bed: "", admissionDate: "",
  reason: ""
};

export default function Inpatients() {
  const [records, setRecords] = useState([]);
  const [patients, setPatients] = useState([]);
  const [beds, setBeds] = useState([]);
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const [a, p, b] = await Promise.all([
        API.get("/admissions"), API.get("/patients"), API.get("/beds")
      ]);
      setRecords(a.data.data || []);
      setPatients(p.data.data || []);
      setBeds(b.data.data || []);
    } catch {
      setMessage("Unable to load admission data");
    }
  };

  useEffect(() => { load(); }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      await API.post("/admissions", form);
      setForm(initial);
      setMessage("Patient admitted successfully");
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Admission failed");
    }
  };

  const discharge = async id => {
    if (!window.confirm("Confirm patient discharge?")) return;
    try {
      await API.put(`/admissions/${id}/discharge`);
      setMessage("Patient discharged successfully");
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Discharge failed");
    }
  };

  const remove = async id => {
    if (!window.confirm("Delete this discharged record?")) return;
    try {
      await API.delete(`/admissions/${id}`);
      setMessage("Admission record deleted");
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div><h1>Inpatient Management</h1><p>Admissions and patient discharge</p></div>
        <span className="appointment-count">Total: {records.length}</span>
      </div>

      {message && <div className="appointment-message">{message}
        <button onClick={() => setMessage("")}>×</button></div>}

      <div className="appointment-form-card">
        <h2>New Patient Admission</h2>
        <form className="appointment-form" onSubmit={submit}>
          <label>Patient<select name="patient" value={form.patient} onChange={change} required>
            <option value="">Select patient</option>
            {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
          </select></label>
          <label>Available Bed<select name="bed" value={form.bed} onChange={change} required>
            <option value="">Select available bed</option>
            {beds.filter(b => b.status === "Available").map(b =>
              <option key={b._id} value={b._id}>{b.bedNumber} - {b.wardName}</option>
            )}
          </select></label>
          <label>Admission Date<input type="date" name="admissionDate" value={form.admissionDate} onChange={change} required /></label>
          <label>Admission Reason<input name="reason" value={form.reason} onChange={change} required /></label>
          <div className="appointment-actions">
            <button type="submit">Admit Patient</button>
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <h2>Admission Records</h2>
        <div className="table-scroll"><table>
          <thead><tr><th>Patient</th><th>Bed</th><th>Admission Date</th><th>Discharge Date</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{records.map(r => <tr key={r._id}>
            <td>{r.patient?.fullName}</td><td>{r.bed?.bedNumber}</td>
            <td>{new Date(r.admissionDate).toLocaleDateString()}</td>
            <td>{r.dischargeDate ? new Date(r.dischargeDate).toLocaleDateString() : "-"}</td>
            <td>{r.reason}</td><td>{r.status}</td>
            <td>{r.status === "Admitted" ?
              <button className="edit-btn" onClick={() => discharge(r._id)}>Discharge</button> :
              <button className="delete-btn" onClick={() => remove(r._id)}>Delete</button>}</td>
          </tr>)}
          {records.length === 0 && <tr><td colSpan="7">No admission records</td></tr>}</tbody>
        </table></div>
      </div>
    </div>
  );
}
