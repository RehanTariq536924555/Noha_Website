import React from "react";
import {
  FaUsers,
  FaWhatsapp,
  FaRegKeyboard,
  FaHandshake,
} from "react-icons/fa"; // Import icons
import styles from "./Expertise.module.css"; // Import the CSS module

const Expertise = () => {
  return (
    <div className={styles.expertiseSection}>
      <div className={styles.header}>
        <h2>Onze Expertise</h2>
      </div>

      <div className={styles.divider}>
        <hr className={styles.dividerLine} />
        <span className={styles.dividerIcon}></span>{" "}
        {/* Optional: Replace with appropriate icon */}
        <hr className={styles.dividerLine} />
      </div>

      <div className={styles.description}>
        <p>Wij maken het verschil, keer op keer!</p>
      </div>

      <div className={styles.cardsContainer}>
        <div className={styles.card}>
          <div className={styles.icon}>
            <FaUsers />
          </div>
          <h3>Professionele partners</h3>
          <p>
            Wij zijn een professionele partner voor onze klanten. We bieden
            deskundig advies, nauwkeurige administratieve diensten en een
            persoonlijke benadering om hen te helpen slagen.
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon}>
            <FaWhatsapp />
          </div>
          <h3>24/7 support via WhatsApp</h3>
          <p>
            Wil jij niet wachten tot de volgende werkdag of tot na het weekend?
            Bij NOHA – Administratie & Advies kun je 24/7 contact opnemen via
            WhatsApp!
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon}>
            <FaRegKeyboard />
          </div>
          <h3>Digitaal</h3>
          <p>
            Bij NOHA – Administratie & Advies werken we digitaal met onze
            klanten. Dit bespaart tijd, biedt flexibiliteit en zorgt voor snelle
            en nauwkeurige communicatie!
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon}>
            <FaHandshake />
          </div>
          <h3>Persoonlijke toewijding</h3>
          <p>
            Iedere klant heeft een vast contactpersoon. Dit zorgt voor een
            persoonlijke en betrokken benadering, waarbij je altijd bij dezelfde
            persoon terecht kunt voor al je vragen en ondersteuning.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Expertise;
