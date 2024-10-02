import React from "react";
import Image from "next/image";
import styles from "./Onz.module.css";

const Onz = () => {
  return (
    <div id="chapters" className={styles.section}>
      <div className={styles.row}>
        <div className={styles.column}>
          <div className={styles.textModule}>
            <h2>Wat is onze werkwijze?</h2>
          </div>
          <div className={styles.divider}>
            <div className={styles.dividerContent}>
              <div className={styles.dividerLeft}>
                <hr />
              </div>
              <div className={styles.dividerIcon}>
                <span className={styles.icon}></span>
              </div>
              <div className={styles.dividerRight}>
                <hr />
              </div>
            </div>
          </div>
          <div className={styles.textModule}>
            <p>Wij brengen structuur en helderheid in jouw onderneming!</p>
          </div>
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.blurbColumn}>
          <div className={styles.blurb}>
            <span className={styles.blurbImage}></span>
            <div className={styles.blurbContent}>
              <h4>Aanmelden</h4>
              <p>
                Na jouw aanmelding gaan we direct aan de slag om je account op
                te zetten. We begeleiden je stap voor stap zodat je snel kunt
                beginnen.
              </p>
            </div>
          </div>
          <div className={styles.blurb}>
            <span className={styles.blurbImage}></span>
            <div className={styles.blurbContent}>
              <h4>Introductie</h4>
              <p>
                Je krijgt van ons een duidelijke instructie video met
                uitgebreide uitleg wat je precies moet aanleveren.
              </p>
            </div>
          </div>
          <div className={styles.blurb}>
            <span className={styles.blurbImage}></span>
            <div className={styles.blurbContent}>
              <h4>Digitaal aanleveren</h4>
              <p>
                Je kan via onze software op een eenvoudige manier documenten,
                bonnen en foto’s uploaden, zowel via onze website als via de
                app. Handig en gebruiksvriendelijk!
              </p>
            </div>
          </div>
        </div>
        <div className={styles.blurbColumn}>
          <div className={styles.blurb}>
            <span className={styles.blurbImage}></span>
            <div className={styles.blurbContent}>
              <h4>Herinnering</h4>
              <p>
                Wij sturen regelmatig handige herinneringen en geven altijd
                duidelijk aan wat je dient aan te leveren. Zo weet je precies
                wat er van je verwacht wordt!
              </p>
            </div>
          </div>
          <div className={styles.blurb}>
            <span className={styles.blurbImage}></span>
            <div className={styles.blurbContent}>
              <h4>Belastingaangiftes</h4>
              <p>
                We zorgen ervoor dat al je aangiftes op tijd ingediend worden.
                Hiermee voorkom je onnodige boetes!
              </p>
            </div>
          </div>
          <div className={styles.blurb}>
            <span className={styles.blurbImage}></span>
            <div className={styles.blurbContent}>
              <h4>Vast contactpersoon</h4>
              <p>
                Je kunt 24/7 contact met jouw vaste contactpersoon opnemen via
                WhatsApp. Wij staan altijd voor je klaar!
              </p>
            </div>
          </div>
        </div>
        <div className={styles.blurbColumn}>
          <div className={styles.blurb}>
            <Image
              className={styles.blurbImage}
              src="/icons8-dua-60.png" // Adjust the path based on your public folder
              alt="Religie"
              width={100} // Adjust width and height as needed
              height={100}
            />
            <div className={styles.blurbContent}>
              <h4>Religie</h4>
              <p>
                We begrijpen en respecteren verschillende geloofsovertuigingen.
                Daarom bieden we aparte contactpersonen aan voor mannen en
                vrouwen. Zo zorgen we dat iedereen zich comfortabel en
                gerespecteerd voelt.
              </p>
            </div>
          </div>
          <div className={styles.blurb}>
            <Image
              className={styles.blurbImage}
              src="/download.jpg" // Correct path for the public folder
              alt="Download"
              width={450} // Adjust width and height as needed
              height={230}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onz;
