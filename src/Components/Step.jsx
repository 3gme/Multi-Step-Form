import { usePerContext } from "../Context/PersonalContext";
import styles from "./Step.module.css";

function Step({ step }) {
  const { title, paragraph } = step;
  const { step: stateStep } = usePerContext();
  console.log(+title === +stateStep);
  return (
    <div className={styles.step}>
      <p
        className={`${styles.title} ${+title === +stateStep ? styles.active : ""}`}
      >
        {title}
      </p>
      <div>
        <p>STEP {title}</p>
        <p>{paragraph.toUpperCase()}</p>
      </div>
    </div>
  );
}

export default Step;
