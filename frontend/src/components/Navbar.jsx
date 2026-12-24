import { Link, NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", to: "/", end: true },
  { key: "submit", label: "Submit Complaint", to: "/submit", end: true },
  { key: "complaints", label: "All Complaints", to: "/complaints", end: false },
];

function Navbar() {
  return (
    <header className="navbar-wrapper">
      <div className="navbar container">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            CF
          </span>
          <span className="brand-text">
            <strong>CampusCare</strong>
            <small>Facility Complaint Portal</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? " is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
