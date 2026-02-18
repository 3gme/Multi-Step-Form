import { usePerContext } from "../../../Context/PersonalContext";
import ControlButton from "../../ControlButton";
import styles from "./FinishingUp.module.css";

const PLAN_PRICES = {
  Arcade: { monthly: 9, yearly: 90 },
  Advanced: { monthly: 12, yearly: 120 },
  Pro: { monthly: 15, yearly: 150 },
};

const ADD_ON_PRICES = {
  "Online service": { monthly: 1, yearly: 10 },
  "Larger storage": { monthly: 2, yearly: 20 },
  "Customizable profile": { monthly: 2, yearly: 20 },
};

function FinishingUp() {
  const { plan, isMonthly, addOns, setStep } = usePerContext();

  const period = isMonthly ? "month" : "year";
  const unit = isMonthly ? "mo" : "yr";
  const planPrice = isMonthly
    ? PLAN_PRICES[plan].monthly
    : PLAN_PRICES[plan].yearly;

  const selectedAddOns = Object.entries(addOns).filter(([, isSelected]) =>
    Boolean(isSelected)
  );

  const addOnsTotal = selectedAddOns.reduce((total, [title]) => {
    const price = isMonthly
      ? ADD_ON_PRICES[title].monthly
      : ADD_ON_PRICES[title].yearly;

    return total + price;
  }, 0);

  const total = planPrice + addOnsTotal;

  return (
    <section className={styles.box}>
      <h1>Finishing up</h1>
      <p className={styles.subtitle}>
        Double-check everything looks OK before confirming.
      </p>

      <div className={styles.summaryCard}>
        <div className={styles.planRow}>
          <div>
            <h5>{`${plan} (${isMonthly ? "Monthly" : "Yearly"})`}</h5>
            <button
              type="button"
              onClick={() => setStep(2)}
              className={styles.changeButton}
            >
              Change
            </button>
          </div>
          <strong>{`$${planPrice}/${unit}`}</strong>
        </div>

        {selectedAddOns.length > 0 && (
          <ul className={styles.addOnsList}>
            {selectedAddOns.map(([title]) => {
              const price = isMonthly
                ? ADD_ON_PRICES[title].monthly
                : ADD_ON_PRICES[title].yearly;

              return (
                <li key={title} className={styles.addOnRow}>
                  <span>{title}</span>
                  <span>{`+$${price}/${unit}`}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className={styles.totalRow}>
        <span>{`Total (per ${period})`}</span>
        <strong>{`+$${total}/${unit}`}</strong>
      </div>

      <ControlButton />
    </section>
  );
}

export default FinishingUp;
