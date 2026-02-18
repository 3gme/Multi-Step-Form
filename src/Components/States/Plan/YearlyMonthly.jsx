import styles from "./YearlyMonthly.module.css";
import { usePerContext } from "../../../Context/PersonalContext";

function BillingToggle() {
  const { isMonthly, setIsMonthly } = usePerContext();

  function handleToggle() {
    const newValue = !isMonthly;
    setIsMonthly(newValue);
  }

  return (
    <div className={styles.container}>
      <span className={!isMonthly ? styles.active : ""}>Yearly</span>

      <div
        className={`${styles.switch} ${isMonthly ? styles.yearly : ""}`}
        onClick={handleToggle}
      >
        <div className={styles.circle}></div>
      </div>

      <span className={isMonthly ? styles.active : ""}>Monthly</span>
    </div>
  );
}

export default BillingToggle;
