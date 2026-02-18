import styles from "./ControlButton.module.css";
import ButtonNext from "./ButtonNext";
import ButtonBack from "./ButtonBack";
import { usePerContext } from "../Context/PersonalContext";

function ControlButton() {
  const { step } = usePerContext();
  return (
    <div className={styles.box}>
      {step > 1 && <ButtonBack />}
      <ButtonNext isSubmit={step === 1} />
    </div>
  );
}

export default ControlButton;
