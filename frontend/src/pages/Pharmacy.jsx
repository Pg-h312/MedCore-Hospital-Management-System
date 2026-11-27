
import React, { useEffect, useState } from "react";
import API from "../services/api";

const initial = {
  medicineName: "", category: "", manufacturer: "",
  batchNumber: "", quantity: 0, price: 0,
  expiryDate: "", supplier: "", status: "Available"
};

export default function Pharmacy() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initial);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const r = await API.get("/medicines");
      setItems(r.data.data || []);
    } catch {
      setMessage("Unable to load medicines");
    }
  };

  useEffect(() => { load(); }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        quantity: Number(form.quantity),
        price: Number(form.price),
        expiryDate: form.expiryDate || null,
        status: Number(form.quantity) > 0 ? form.status : "Out of Stock"
      };

      if (editId) await API.put(`/medicines/${editId}`, payload);
      else await API.post("/medicines", payload);

      setForm(initial);
      setEditId(null);
      setMessage("Medicine saved successfully");
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Save failed");
    }
  };

  const edit = m => {
    setEditId(m._id);
    setForm({
      ...m,
      expiryDate: m.expiryDate ? m.expiryDate.slice(0, 10) : ""
    });
  };

  const remove = async id => {
    if (!window.confirm("Delete this medicine?")) return;
    try {
      await API.delete(`/medicines/${id}`);
      setMessage("Medicine deleted");
      await load();
    } catch {
      setMessage("Delete failed");
    }
  };

  const filtered = items.filter(m =>
    `${m.medicineName} ${m.category} ${m.batchNumber}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="appointment-page">
      <div className="page-heading">
        <div><h1>Pharmacy Management</h1><p>Medicine inventory and stock</p></div>
        <span className="appointment-count">Total: {items.length}</span>
      </div>

      {message && <div className="appointment-message">{message}
        <button onClick={() => setMessage("")}>×</button></div>}

      <div className="appointment-form-card">
        <h2>{editId ? "Edit Medicine" : "Add Medicine"}</h2>
        <form className="appointment-form" onSubmit={submit}>
          <label>Medicine Name<input name="medicineName" value={form.medicineName} onChange={change} required /></label>
          <label>Category<input name="category" value={form.category} onChange={change} required /></label>
          <label>Manufacturer<input name="manufacturer" value={form.manufacturer} onChange={change} /></label>
          <label>Batch Number<input name="batchNumber" value={form.batchNumber} onChange={change} /></label>
          <label>Quantity<input type="number" min="0" name="quantity" value={form.quantity} onChange={change} required /></label>
          <label>Price<input type="number" min="0" name="price" value={form.price} onChange={change} required /></label>
          <label>Expiry Date<input type="date" name="expiryDate" value={form.expiryDate} onChange={change} /></label>
          <label>Supplier<input name="supplier" value={form.supplier} onChange={change} /></label>
          <div className="appointment-actions">
            <button type="submit">{editId ? "Update" : "Add Medicine"}</button>
            {editId && <button type="button" className="cancel-btn" onClick={() => {setEditId(null);setForm(initial);}}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="appointment-table-card">
        <div className="table-heading"><h2>Medicine Inventory</h2>
          <input placeholder="Search medicine..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="table-scroll"><table>
          <thead><tr><th>Name</th><th>Category</th><th>Batch</th><th>Quantity</th><th>Price</th><th>Expiry</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(m => <tr key={m._id}>
            <td>{m.medicineName}</td><td>{m.category}</td><td>{m.batchNumber}</td>
            <td>{m.quantity}</td><td>₹{m.price}</td>
            <td>{m.expiryDate ? new Date(m.expiryDate).toLocaleDateString() : "-"}</td>
            <td>{m.quantity > 0 ? m.status : "Out of Stock"}</td>
            <td><button className="edit-btn" onClick={() => edit(m)}>Edit</button>
              <button className="delete-btn" onClick={() => remove(m._id)}>Delete</button></td>
          </tr>)}
          {filtered.length === 0 && <tr><td colSpan="8">No medicines found</td></tr>}</tbody>
        </table></div>
      </div>
    </div>
  );
}
