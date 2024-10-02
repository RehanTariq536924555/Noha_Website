import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const About = () => {
  return (
    <div id="about" className="container my-5 bg-light">
      <div className="row">
        {/* Left Column */}
        <div className="col-md-6">
          <h2 className="mb-4">Over ons</h2>

          <div className="d-flex align-items-center mb-4">
            <hr className="flex-grow-1" />
            <span
              className="mx-3"
              style={{ fontSize: "2rem", color: "#007bff" }}
            >
              
            </span>
            <hr className="flex-grow-1" />
          </div>

          <p>
            Bij NOHA – Administratie & Advies bieden we een breed scala aan
            diensten aan voor ZZP’ers. We verzorgen de complete boekhouding,
            belastingaangiftes en financieel advies op maat. Daarnaast helpen we
            je bij het opstellen van een business plan en bieden we begeleiding
            bij financiële beslissingen. Kortom, we staan klaar om ZZP’ers te
            ondersteunen bij al hun administratieve en financiële behoeften!
          </p>
          <p>
            Wij bieden de mogelijkheid om mannen en vrouwen gescheiden te
            behandelen met een vast contactpersoon. We zorgen ervoor dat we een
            persoonlijke benadering bieden die rekening houdt met de specifieke
            behoeften van al onze cliënten.
          </p>

          <p
            style={{
              fontFamily: "Roboto, sans-serif",
              fontWeight: "bold",
              textAlign: "center",
              color: "#333",
            }}
          >
            Noha – Administratie & Advies
          </p>
        </div>

        {/* Right Column */}
        <div className="col-md-6">
          <div className="position-relative">
            <img
              src="https://boekhoudernoha.nl/wp-content/uploads/2023/11/421.webp"
              alt="Noha Administratie & Advies"
              className="img-fluid rounded shadow"
            />
            <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
