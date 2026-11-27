
import React, { useEffect, useState } from "react";
import API from "../services/api";

const initial = {
  patient: "", description: "", amount: "",
  paidAmount: 0, paymentMethod: "Cash"
};

export default function Billing() {
  const [bills, setBills] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(initial);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const load = async () => {
    try {
      const [b, p] = await Promise.all([API.get("/bills"), API.get("/patients")]);
      setBills(b.data.data || []);
      setPatients(p.data.data || []);
    } catch {
      setMessage("Unable to load billing records");
    }
  };

  useEffect(() => { load(); }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        amount: Number(form.amount),
        paidAmount: Number(form.paidAmount)
      };
      if (editId) await API.put(`/bills/${editId}`, payload);
      else await API.post("/bills", payload);
      setForm(initial);
      setEditId(null);
      setMessage("Bill saved successfully");
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Save failed");
    }
  };

  const edit = b => {
    setEditId(b._id);
    setForm({
      patient: b.patient?._id || "",
      description: b.description,
      amount: b.amount,
      paidAmount: b.paidAmount,
      paymentMethod: b.paymentMethod
    });
  };

  const remove = async id => {
    if (!window.confirm("Delete this bill?")) return;
    try {
      await API.delete(`/bills/${id}`);
      setMessage("Bill deleted");
      await load();
    } catch {
      setMessage("Delete failed");
    }
  };

  const filtered = bills.filter(b =>
    `${b.billNumber} ${b.patient?.fullName || ""} ${b.status}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const total = bills.reduce((s, b) => s + b.amount, 0);
  const collected = bills.reduce((s, b) => s + b.paidAmount, 0);

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div><h1>Billing & Payments</h1><p>Manage patient invoices and payments</p></div>
        <span className="appointment-count">Bills: {bills.length}</span>
      </div>

      <div className="appointment-form-card">
        <h2>Billing Summary</h2>
        <p>Total Billed: ₹{total} | Collected: ₹{collected} | Balance: ₹{total - collected}</p>
      </div>

      {message && <div className="appointment-message">{message}
        <button onClick={() => setMessage("")}>×</button></div>}

      <div className="appointment-form-card">
        <h2>{editId ? "Update Bill" : "Create Bill"}</h2>
        <form className="appointment-form" onSubmit={submit}>
          <label>Patient<select name="patient" value={form.patient} onChange={change} required>
            <option value="">Select patient</option>
            {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
          </select></label>
          <label>Description<input name="description" value={form.description} onChange={change} required /></label>
          <label>Total Amount<input type="number" min="0" name="amount" value={form.amount} onChange={change} required /></label>
          <label>Paid Amount<input type="number" min="0" name="paidAmount" value={form.paidAmount} onChange={change} required /></label>
          <label>Payment Method<select name="paymentMethod" value={form.paymentMethod} onChange={change}>
            {["Cash", "UPI", "Card", "Bank Transfer"].map(x => <option key={x}>{x}</option>)}
          </select></label>
          <div className="appointment-actions">
            <button type="submit">{editId ? "Update Bill" : "Create Bill"}</button>
            {editId && <button type="button" className="cancel-btn" onClick={() => {setEditId(null);setForm(initial);}}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading"><h2>All Bills</h2>
          <input placeholder="Search bills..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="table-scroll"><table>
          <thead><tr><th>Bill ID</th><th>Patient</th><th>Description</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(b => <tr key={b._id}>
            <td>{b.billNumber}</td><td>{b.patient?.fullName}</td><td>{b.description}</td>
            <td>₹{b.amount}</td><td>₹{b.paidAmount}</td><td>₹{b.amount - b.paidAmount}</td>
            <td>{b.status}</td>
            <td><button className="edit-btn" onClick={() => edit(b)}>Edit</button>
              <button className="delete-btn" onClick={() => remove(b._id)}>Delete</button></td>
          </tr>)}
          {filtered.length === 0 && <tr><td colSpan="8">No bills found</td></tr>}</tbody>
        </table></div>
      </div>
    </div>
  );
}
