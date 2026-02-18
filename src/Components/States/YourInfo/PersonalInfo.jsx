import { useState } from "react";
import styles from "./PersonalInfo.module.css";
import ControlButton from "../../ControlButton";
import { usePerContext } from "../../../Context/PersonalContext";

function PersonalInfo({ onNext }) {
  const { name, email, phone, setName, setEmail, setPhone, setStep } =
    usePerContext();

  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log({ name, email, phone });
      setStep((step) => step + 1);
      if (onNext) onNext();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h1>Personal info</h1>
      <p>Please provide your name, email address, and phone number.</p>

      <div className={styles.field}>
        <label>Name</label>
        {errors.name && <span className={styles.error}>{errors.name}</span>}
        <input
          type="text"
          placeholder="e.g. Stephen King"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={errors.name ? styles.errorInput : ""}
        />
      </div>

      <div className={styles.field}>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="e.g. stephenking@lorem.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={errors.email ? styles.errorInput : ""}
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>

      <div className={styles.field}>
        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="e.g. +1 234 567 890"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={errors.phone ? styles.errorInput : ""}
        />
        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
      </div>

      <ControlButton />
    </form>
  );
}

export default PersonalInfo;
