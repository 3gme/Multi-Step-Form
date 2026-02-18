import Plan from "./Plan";
import styles from "./SelectPlan.module.css";
import YearlyMonthly from "./YearlyMonthly";

import plan1 from "../../../assets/images/icon-arcade.svg";
import plan2 from "../../../assets/images/icon-advanced.svg";
import plan3 from "../../../assets/images/icon-pro.svg";
import ControlButton from "../../ControlButton";

const plans = [
  {
    img: plan1,
    title: "Arcade",
  },
  {
    img: plan2,
    title: "Advanced",
  },
  {
    img: plan3,
    title: "Pro",
  },
];

function SelectPlan() {
  return (
    <div className={styles.box}>
      <div>
        <h1>Select your plan</h1>
        <p>You have the option monthly or yearly billing.</p>

        <ul className={styles.plans}>
          {plans.map((plan) => (
            <Plan plan={plan} key={plan.title} />
          ))}
        </ul>

        <YearlyMonthly />
      </div>
      <ControlButton />
    </div>
  );
}

export default SelectPlan;
