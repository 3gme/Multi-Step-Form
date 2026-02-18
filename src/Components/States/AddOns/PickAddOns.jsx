import styles from "./PickAddOns.module.css";

import AddOnItem from "./AddOnItem";
import ControlButton from "../../ControlButton";

const addOns = [
  {
    title: "Online service",
    body: "Access to multiplayer games",
    costMonthly: 1,
    constYearly: 10,
  },
  {
    title: "Larger storage",
    body: "Extra 1TB of cloud save",
    costMonthly: 2,
    constYearly: 20,
  },
  {
    title: "Customizable profile",
    body: "Custom theme on your profile",
    costMonthly: 2,
    constYearly: 20,
  },
];

function PickAddOns() {
  return (
    <div className={styles.box}>
      <h1>Pick add-ons</h1>
      <p>Add-ons help enhace your gaming experience.</p>

      <ul className={styles.addOnsList}>
        {addOns.map((add) => (
          <li className={styles.addOnItem}>
            <AddOnItem add={add} />
          </li>
        ))}
      </ul>

      <ControlButton />
    </div>
  );
}

export default PickAddOns;
