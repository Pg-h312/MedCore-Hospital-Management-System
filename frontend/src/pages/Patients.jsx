
import { useEffect, useState } from "react";
import API from "../services/api";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "Male",
    phone: "",
    email: "",
    address: "",
    bloodGroup: "",
    medicalCondition: ""
  });

  // Fetch patients from MongoDB through backend API
  const fetchPatients = async () => {
    try {
      setLoading(true);
      const response = await API.get("/patients");
      setPatients(response.data.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to fetch patients"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add patient
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/patients", {
        ...form,
        age: Number(form.age)
      });

      setMessage("Patient added successfully!");

      setForm({
        fullName: "",
        age: "",
        gender: "Male",
        phone: "",
        email: "",
        address: "",
        bloodGroup: "",
        medicalCondition: ""
      });

      fetchPatients();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to add patient"
      );
    }
  };

  // Delete patient
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/patients/${id}`);
      setMessage("Patient deleted successfully!");
      fetchPatients();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete patient"
      );
    }
  };

  const filteredPatients = patients.filter((patient) =>
    patient.fullName.toLowerCase().includes(search.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="patients-page">
      <h1>Patient Management</h1>
      <p>Manage hospital patient records</p>

      {message && <div className="message">{message}</div>}

      <div className="patient-form-card">
        <h2>Add New Patient</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="fullName"
            placeholder="Patient Full Name"
            value={form.fullName}
            onChange={handleChange}
            required
          />

          <input
            name="age"
            type="number"
            min="0"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            name="bloodGroup"
            placeholder="Blood Group"
            value={form.bloodGroup}
            onChange={handleChange}
          />

          <input
            name="medicalCondition"
            placeholder="Medical Condition"
            value={form.medicalCondition}
            onChange={handleChange}
          />

          <button type="submit">Add Patient</button>
        </form>
      </div>

      <div className="patient-list-card">
        <h2>All Patients ({patients.length})</h2>

        <input
          className="search-input"
          placeholder="Search by name or Patient ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p>Loading patients...</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Phone</th>
                  <th>Blood Group</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient._id}>
                    <td>{patient.patientId}</td>
                    <td>{patient.fullName}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.phone}</td>
                    <td>{patient.bloodGroup || "-"}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(patient._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan="7">No patients found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Patients;
