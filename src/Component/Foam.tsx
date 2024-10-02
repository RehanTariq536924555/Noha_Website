import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import styles from './Foam.module.css'; // Import CSS module

const Foam = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <h2 className="mb-4">Meld je direct aan als klant!</h2>
          
          <div className={`d-flex align-items-center mb-4 ${styles.divider}`}>
            <hr className="flex-grow-1" />
            <span className={`mx-2 ${styles.specialIcon}`}></span>
            <hr className="flex-grow-1" />
          </div>

          <p className="mt-4">
            Word vandaag nog lid en ervaar de professionele service van NOHA – Administratie & Advies
          </p>

          <form
            method="post"
            action="https://boekhoudernoha.nl/"
            className="mt-4 needs-validation"
            noValidate
          >
            <div className="row">
              {/* Personal Information */}
              <div className="col-md-6 mb-3">
                <label htmlFor="firstName" className="form-label">Voornaam</label>
                <input
                  type="text"
                  id="firstName"
                  className="form-control"
                  placeholder="Voornaam"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="lastName" className="form-label">Achternaam</label>
                <input
                  type="text"
                  id="lastName"
                  className="form-control"
                  placeholder="Achternaam"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="companyName" className="form-label">Bedrijfsnaam</label>
                <input
                  type="text"
                  id="companyName"
                  className="form-control"
                  placeholder="Bedrijfsnaam"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="kvkDate" className="form-label">Datum KVK inschrijving</label>
                <input
                  type="date"
                  id="kvkDate"
                  className="form-control"
                />
              </div>
              {/* Address Information */}
              <div className="col-md-6 mb-3">
                <label htmlFor="street" className="form-label">Straatnaam</label>
                <input
                  type="text"
                  id="street"
                  className="form-control"
                  placeholder="Straatnaam"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="houseNumber" className="form-label">Huisnummer</label>
                <input
                  type="text"
                  id="houseNumber"
                  className="form-control"
                  placeholder="Huisnummer"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="postalCode" className="form-label">Postcode</label>
                <input
                  type="text"
                  id="postalCode"
                  className="form-control"
                  placeholder="Postcode"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="city" className="form-label">Woonplaats</label>
                <input
                  type="text"
                  id="city"
                  className="form-control"
                  placeholder="Woonplaats"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="email" className="form-label">E-mail</label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="E-mail"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="birthDate" className="form-label">Geboortedatum</label>
                <input
                  type="date"
                  id="birthDate"
                  className="form-control"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="phone" className="form-label">Telefoonnummer</label>
                <input
                  type="text"
                  id="phone"
                  className="form-control"
                  placeholder="Telefoonnummer"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="kvkNumber" className="form-label">KVK-nummer</label>
                <input
                  type="text"
                  id="kvkNumber"
                  className="form-control"
                  placeholder="KVK-nummer"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="vatNumber" className="form-label">BTW-nummer</label>
                <input
                  type="text"
                  id="vatNumber"
                  className="form-control"
                  placeholder="BTW-nummer"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="gender" className="form-label">Man / vrouw</label>
                <select id="gender" className="form-select" required>
                  <option value="" disabled>Man / vrouw</option>
                  <option value="man">man</option>
                  <option value="vrouw">vrouw</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="legalForm" className="form-label">Rechtsvorm</label>
                <select id="legalForm" className="form-select" required>
                  <option value="" disabled>Rechtsvorm</option>
                  <option value="Eenmanszaak">Eenmanszaak</option>
                  <option value="Vennootschap onder Firma">Vennootschap onder Firma</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="startBookkeeping" className="form-label">Start boekhouding</label>
                <select id="startBookkeeping" className="form-select" required>
                  <option value="" disabled>Start boekhouding</option>
                  <option value="1 januari">1 januari</option>
                  <option value="1 februari">1 februari</option>
                  <option value="1 maart">1 maart</option>
                  <option value="1 april">1 april</option>
                  <option value="1 mei">1 mei</option>
                  <option value="1 juni">1 juni</option>
                  <option value="1 juli">1 juli</option>
                  <option value="1 augustus">1 augustus</option>
                  <option value="1 september">1 september</option>
                  <option value="1 oktober">1 oktober</option>
                  <option value="1 november">1 november</option>
                  <option value="1 december">1 december</option>
                </select>
              </div>
              <div className="col-md-12 mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    id="condition1"
                    className="form-check-input"
                    required
                  />
                  <label htmlFor="condition1" className="form-check-label">
                    Ik ga akkoord dat ik maandelijks mijn boekhouding dien aan te leveren voor de 5e van elke maand over de voorgaande maand
                  </label>
                </div>
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    id="condition2"
                    className="form-check-input"
                    required
                  />
                  <label htmlFor="condition2" className="form-check-label">
                    Ik ga akkoord dat NOHA - Administratie & Advies mijn gegevens zal verwerken om een account aan te maken en om mijn boekhouding op te starten
                  </label>
                </div>
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    id="condition3"
                    className="form-check-input"
                    required
                  />
                  <label htmlFor="condition3" className="form-check-label">
                    Ik ga akkoord dat wanneer ik dit formulier verstuur mijn abonnement start vanaf de gewenste datum en wanneer ik mijn abonnement wilt opzeggen ik dit vóór de 1e van de nieuwe kalender maand dien te doen en ik de maand die volgt nog moet voldoen
                  </label>
                </div>
              </div>
              <div className="col-md-12 mb-3">
                <button type="submit" className="btn btn-primary">Verstuur</button>
              </div>
            </div>
          </form>
        </div>

        <div className="col-md-6 d-flex align-items-center">
          <img
            src="https://boekhoudernoha.nl/wp-content/uploads/2023/11/olena-bohovyk-dIMJWLx1YbE-unsplash-scaled.jpg"
            alt="Olena Bohovyk"
            className={`img-fluid rounded shadow-sm mx-auto ${styles.image}`}
          />
        </div>
      </div>
    </div>
  );
}

export default Foam;
