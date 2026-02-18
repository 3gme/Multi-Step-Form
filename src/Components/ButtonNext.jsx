import { usePerContext } from "../Context/PersonalContext";
import styles from "./ButtonNext.module.css";

function ButtonNext({ isSubmit = false }) {
  const { step, setStep, setConfirmed } = usePerContext();

  function handleClick() {
    if (!isSubmit) {
      if (step === 4) {
        setConfirmed(true);
        return;
      }
      setStep((step) => step + 1);
    }
  }

  return (
    <button
      type={isSubmit ? "submit" : "button"}
      className={styles.button}
      onClick={handleClick}
    >
      {`${step === 4 ? "Confirm" : "Next Step"}`}
    </button>
  );
}

export default ButtonNext;
