
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Layout from "./components/Layout";
import Appointments from "./pages/Appointments";
import Doctors from "./pages/Doctors";
import Departments from "./pages/Departments";
import Beds from "./pages/Beds";
import Pharmacy from "./pages/Pharmacy";
import Laboratory from "./pages/Laboratory";
import Billing from "./pages/Billing";
import Inpatients from "./pages/Inpatients";
import Staff from "./pages/Staff";
import Reports from "./pages/Reports";
import AIAssistant from "./pages/AIAssistant";

import "./App.css";

const modules = [
  { path: "appointments", name: "Appointment Management" },
  { path: "doctors", name: "Doctor Management" },
  { path: "departments", name: "Department Management" },
  { path: "beds", name: "Bed & Ward Management" },
  { path: "pharmacy", name: "Pharmacy Management" },
  { path: "billing", name: "Billing & Payments" },
  { path: "reports", name: "Reports & Analytics" },
  { path: "laboratory", name: "Laboratory Management" },
  { path: "inpatients", name: "Inpatient & Discharge Management" },
  { path: "staff", name: "Staff Management" },
  { path: "ai-assistant", name: "AI Hospital Assistant" },
  
  
];

function ModulePlaceholder({ name }) {
  return (
    <div className="placeholder-page">
      <h1>{name}</h1>
      <p>
        This module is under development.
        Features and database integration will be added soon.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/beds" element={<Beds />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/laboratory" element={<Laboratory />} />
          <Route path="/billing" element={<Billing />} />
           <Route path="/inpatients" element={<Inpatients />} />
           <Route path="/staff" element={<Staff />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />

          {modules.map((module) => (
            <Route
              key={module.path}
              path={module.path}
              element={<ModulePlaceholder name={module.name} />}
            />
          ))}

          <Route
            path="*"
            element={<ModulePlaceholder name="404 - Page Not Found" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

