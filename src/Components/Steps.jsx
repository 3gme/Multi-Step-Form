import Step from "./Step";
import styles from "./Steps.module.css";

const StepsArray = [
  { title: "1", paragraph: "Your Info" },
  { title: "2", paragraph: "Select plan" },
  { title: "3", paragraph: "adds-ons" },
  { title: "4", paragraph: "summary" },
];

function Steps() {
  return (
    <div className={styles.Steps}>
      <ul>
        {StepsArray.map((step, i) => (
          <li>
            <Step step={step} key={step.title + step.paragraph} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Steps;
