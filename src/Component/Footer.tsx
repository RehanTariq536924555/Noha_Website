import React from 'react';
import { FaFacebookF, FaInstagram, FaGoogle, FaLinkedinIn, FaMapMarkerAlt, FaEnvelope, FaWhatsapp } from 'react-icons/fa'; // Import additional icons
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import styles from './Footer.module.css'; // Import custom CSS module

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row">
          {/* Column 1 */}
          <div className="col-md-4 mb-4">
            <a href="https://boekhoudernoha.nl" target="_blank" rel="noopener noreferrer">
              <img
                src="https://boekhoudernoha.nl/wp-content/uploads/2023/11/kg-102336931-removebg-preview.png"
                alt="kg-102336931-removebg-preview"
                className="img-fluid"
                loading="lazy"
                decoding="async"
              />
            </a>
            <hr className="my-4" />
            <p>Boekhouder voor iedere ZZP’er.</p>
          </div>

          {/* Column 2 */}
          <div className="col-md-4 mb-4">
            <h5>Meer Informatie</h5>
            <hr className="my-4" />
            <ul className="list-unstyled">
              <li><a href="https://boekhoudernoha.nl/">Homepagina</a></li>
              <li><a href="https://boekhoudernoha.nl/#accounting">Boekhoudpakket</a></li>
              <li><a href="https://boekhoudernoha.nl/#booked">Aanmeldformulier</a></li>
              <li><a href="https://boekhoudernoha.nl/tarieven/">Tarieven</a></li>
              <li><a href="https://boekhoudernoha.nl/#about">Over ons</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-md-4 mb-4">
            <h5>Contact Info</h5>
            <hr className="my-4" />
            <div>
              <h6><FaMapMarkerAlt /> Locatie</h6>
              <p>Koningsbeltweg 41D<br />1329 AB Almere</p>
            </div>
            <div>
              <h6><FaEnvelope /> E-mail</h6>
              <p>info@noha-administratie.nl</p>
            </div>
            <div>
              <h6><FaWhatsapp /> WhatsApp</h6>
              <p>+31623275761 (women only)<br />+31645538579 (men only)</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="row">
          <div className="col-12 text-center">
            <p>
              Copyright © 2023 NOHA – Administratie & Advies, All rights reserved.<br />
              KVK-nummer: 88718832 | Becon-nummer: 748316 | Btw-nummer: NL004642498850 | 
              <a href="https://drive.google.com/file/d/1XjQ42iV64AcuLr82QTi7sZSnzyjSlvHq/view?usp=sharing" target="_blank" rel="noopener noreferrer">Algemene Voorwaarden</a>
            </p>
            <ul className="list-inline">
              <li className="list-inline-item">
                <a href="https://www.facebook.com/profile.php?id=100087851242262" className="btn btn-outline-primary" target="_blank" rel="noopener noreferrer">
                  <FaFacebookF /> Facebook
                </a>
              </li>
              <li className="list-inline-item">
                <a href="http://www.instagram.com/boekhoudernoha" className="btn btn-outline-primary" target="_blank" rel="noopener noreferrer">
                  <FaInstagram /> Instagram
                </a>
              </li>
              <li className="list-inline-item">
                <a href="#" className="btn btn-outline-primary" target="_blank" rel="noopener noreferrer">
                  <FaGoogle /> Google
                </a>
              </li>
              <li className="list-inline-item">
                <a href="https://www.linkedin.com/in/noha-boekhouding-8442272a1" className="btn btn-outline-primary" target="_blank" rel="noopener noreferrer">
                  <FaLinkedinIn /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
