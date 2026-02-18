import { usePerContext } from "../Context/PersonalContext";
import styles from "./ButtonBack.module.css";

function ButtonBack() {
  const { setStep } = usePerContext();

  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => setStep((step) => step - 1)}
    >
      Go Back
    </button>
  );
}

export default ButtonBack;
