import { usePerContext } from "../Context/PersonalContext";
import styles from "./Main.module.css";
import SelectPlan from "./States/Plan/SelectPlan";
import PersonalInfo from "./States/YourInfo/PersonalInfo";

function Main() {
  const { step } = usePerContext();
  return (
    <div className={styles.main}>
      {step === 1 && <PersonalInfo />}
      {step === 2 && <SelectPlan />}
      {step === 3 && 3}
      {step === 4 && 4}
    </div>
  );
}

export default Main;
