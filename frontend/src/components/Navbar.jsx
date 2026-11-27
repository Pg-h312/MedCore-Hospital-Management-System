
import React from "react";

function Navbar() {
  return (
    <header className="top-navbar">
      <div>
        <h3>Hospital Administration</h3>
        <p>Manage your hospital operations</p>
      </div>

      <div className="navbar-right">
        <button className="notification-btn" type="button">
          🔔
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Admin</strong>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
