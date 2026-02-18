import { usePerContext } from "../../../Context/PersonalContext";
import styles from "./Plan.module.css";

function Plan({ plan }) {
  const { img, title } = plan;
  const { isMonthly, getCost, setPlan, plan: currentPlane } = usePerContext();

  function hanldeOnClick() {
    setPlan(title);
  }

  return (
    <li
      onClick={hanldeOnClick}
      className={`${styles.plan} ${currentPlane === title ? styles.active : ""}`}
    >
      <img src={img} alt={title} />

      <div>
        <h5>{title}</h5>
        <p>{getCost(title)}</p>
      </div>

      {!isMonthly && <p className={styles.monthFree}>2 month free</p>}
    </li>
  );
}

export default Plan;
