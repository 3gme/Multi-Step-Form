import { usePerContext } from "../../../Context/PersonalContext";
import styles from "./AddOnItem.module.css";

function AddOnItem({ add }) {
  const { isMonthly, addOns, setAddOns } = usePerContext();
  const { title, body, costMonthly, constYearly } = add;

  function handleOnClick() {
    setAddOns((addOns) => ({ ...addOns, [title]: !addOns[title] }));
  }

  return (
    <div
      className={`${styles.addItem} ${addOns[title] ? styles.active : ""}`}
      onClick={handleOnClick}
    >
      <input type="checkbox" checked={addOns[title]}></input>
      <div>
        <h5>{title}</h5>
        <p>{body}</p>
      </div>
      <span>{`+$${isMonthly ? costMonthly + "mo" : constYearly + "yr"}`}</span>
    </div>
  );
}

export default AddOnItem;
