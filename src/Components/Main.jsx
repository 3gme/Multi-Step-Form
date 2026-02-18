import { usePerContext } from "../Context/PersonalContext";
import styles from "./Main.module.css";
import PickAddOns from "./States/AddOns/PickAddOns";
import SelectPlan from "./States/Plan/SelectPlan";
import FinishingUp from "./States/Summary/FinishingUp";
import PersonalInfo from "./States/YourInfo/PersonalInfo";
import ThankYou from "./ThankYou";

function Main() {
  const { step, confirmed } = usePerContext();
  if (confirmed) {
    return <ThankYou />;
  }
  return (
    <div className={styles.main}>
      {step === 1 && <PersonalInfo />}
      {step === 2 && <SelectPlan />}
      {step === 3 && <PickAddOns />}
      {step === 4 && <FinishingUp />}
    </div>
  );
}

export default Main;
