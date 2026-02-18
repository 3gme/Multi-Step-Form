import { usePerContext } from "../Context/PersonalContext";
import styles from "./ButtonBack.module.css";

function ButtonBack() {
  const { setStep } = usePerContext();

  return (
    <button
      type="submit"
      className={styles.button}
      onClick={() => setStep((step) => step - 1)}
    >
      Next Step
    </button>
  );
}

export default ButtonBack;
