import React from "react";
import styles from "./Navbar.module.css"; // Import the CSS module

const Navbar = () => {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light bg-light ${styles.navbar}`}
      style={{ height: "100px" }}
    >
      <a className="navbar-brand" href="https://boekhoudernoha.nl/">
        <img
          src="https://boekhoudernoha.nl/wp-content/uploads/2023/11/kg-102336931-removebg-preview.png"
          alt="Logo"
          className={styles.logo}
        />
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ml-auto">
          <li className="nav-item active">
            <a className="nav-link" href="https://boekhoudernoha.nl/">
              Homepagina <span className="sr-only">(current)</span>
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link"
              href="https://boekhoudernoha.nl/#accounting"
            >
              Boekhoudpakket
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="https://boekhoudernoha.nl/#booked">
              Aanmeldformulier
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="https://boekhoudernoha.nl/tarieven/">
              Tarieven
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="https://boekhoudernoha.nl/#about">
              Over ons
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
