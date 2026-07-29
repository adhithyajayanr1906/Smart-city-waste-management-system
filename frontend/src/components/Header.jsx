/**
 * Header.jsx
 * Simple reusable header used across public-facing pages.
 */
function Header({ title = "Smart Waste Management System" }) {
  return (
    <header className="public-header">
      <h1>
        <span className="brand-icon" role="img" aria-label="recycle">
          ♻️
        </span>
        {title}
      </h1>
    </header>
  );
}

export default Header;
