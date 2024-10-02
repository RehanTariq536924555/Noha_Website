import React from "react";
import styles from "./Reviews.module.css"; // Import the CSS module

const Reviews = () => {
  return (
    <div className={styles.reviewsSection}>
      <div className={styles.dividerTop}></div>

      <div className={styles.textCenter}>
        <h3>Reviews</h3>
        <h2>What do our clients think?</h2>
      </div>

      <div className={styles.divider}>
        <hr className={styles.dividerLine} />
        <span className={styles.dividerIcon}></span>
        <hr className={styles.dividerLine} />
      </div>

      <div className={styles.testimonialsContainer}>
        {/* Testimonial 1 */}
        <div className={styles.testimonial}>
          <div
            className={styles.testimonialPortrait}
            style={{
              backgroundImage:
                'url("https://boekhoudernoha.nl/wp-content/uploads/2023/11/Origineel-1-1.png")',
            }}
          ></div>
          <div className={styles.testimonialDescription}>
            <p>
              Een top boekhouder die mee denkt, mee helpt en super goed
              bereikbaar is (24/7). Ik ben ook erg tevreden met de kwaliteit van
              het werk. Er wordt echt moeite gedaan om zaken uit te leggen.
              Kortom je krijgt echt waar voor je geld!
            </p>
            <span className={styles.testimonialAuthor}>
              Nouhayla - Nayas Living
            </span>
            <p className={styles.testimonialMeta}>www.nayasliving.nl</p>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className={styles.testimonial}>
          <div
            className={styles.testimonialPortrait}
            style={{
              backgroundImage:
                'url("https://boekhoudernoha.nl/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-22-at-6.32.38-PM.jpeg")',
            }}
          ></div>
          <div className={styles.testimonialDescription}>
            <p>
              Vanaf het eerste moment ben ik professioneel en deskundig
              geholpen. Inmiddels een jaar verder en geen seconde spijt gehad.
              100% waard!
            </p>
            <span className={styles.testimonialAuthor}>
              Ghizlane - Zuster Jadi
            </span>
            <p className={styles.testimonialMeta}>Verpleegkundige</p>
          </div>
        </div>

        {/* Testimonial 3 */}
        <div className={styles.testimonial}>
          <div
            className={styles.testimonialPortrait}
            style={{
              backgroundImage:
                'url("https://boekhoudernoha.nl/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-22-at-6.45.39-PM.jpeg")',
            }}
          ></div>
          <div className={styles.testimonialDescription}>
            <p>
              Top boekhouder! 24/7 bereikbaar, zeker een aanrader voor iedereen.
              Ik ben erg tevreden met de werkzaamheden die je verricht en mij
              heb je als vaste klant.
            </p>
            <span className={styles.testimonialAuthor}>
              Asma - Hijama and Cupping House
            </span>
            <p className={styles.testimonialMeta}>www.hijamacuppinghouse.nl</p>
          </div>
        </div>
      </div>

      <div className={styles.dividerBottom}></div>
    </div>
  );
};

export default Reviews;
