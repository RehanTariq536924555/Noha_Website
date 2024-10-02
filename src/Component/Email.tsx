"use client";
import React, { useState } from "react";
import styles from "./Email.module.css";

const Email = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (email.trim() === "") {
      setError("Email address is required");
    } else if (!emailRegex.test(email)) {
      setError("Invalid email address");
    } else {
      console.log("Form submitted with email:", email);
      setError(null);
      setEmail("");
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) setError(null);
  };

  return (
    <div className={styles.emailSection}>
      <div className={styles.emailContent}>
        <div className={styles.emailImageContainer}>
          <img
            src="https://boekhoudernoha.nl/wp-content/uploads/2023/11/how-finance-departments-are-changing-1536x1536-500.webp"
            alt="Finance Departments"
            className={styles.emailImage}
            decoding="async"
            width="600"
            height="600"
          />
        </div>

        <div className={styles.emailTextContainer}>
          <div className={styles.heroSection}>
            <h1 className={styles.heroTitle}>
              De BOEKHOUDER VOOR IEDERE ZZP’er
            </h1>
            <p className={styles.heroSubtitle}>
              Focus op jouw onderneming, wij regelen de rest!
            </p>
          </div>
          <form className={styles.emailForm} onSubmit={handleSubmit}>
            <div className={styles.formField}>
              <label htmlFor="email" className={styles.formLabel}>
                E-mail
              </label>
              <input
                type="email"
                id="email"
                className={styles.formInput}
                name="email"
                placeholder="E-mail"
                value={email}
                onChange={handleEmailChange}
                required
              />
              {error && <p className={styles.errorText}>{error}</p>}
            </div>
            <button type="submit" className={styles.submitButton}>
              Verstuur
            </button>

            <p>
              Wil je meer weten? Vul hierboven je e-mail adres in en ontvang
              alle informatie direct in je inbox!
            </p>
          </form>
        </div>
      </div>

      <div className={styles.bottomDivider}></div>
    </div>
  );
};

export default Email;
