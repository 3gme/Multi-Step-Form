import styles from "./ThankYou.module.css";
import image from "../assets/images/icon-thank-you.svg";

function ThankYou() {
  return (
    <div className={styles.box}>
      <img src={image} alt="Thank You" />
      <h2>Thank You !</h2>
      <p>
        Thanks for confirming your subscrition! we hope you have fun using our
        platform. If you ever need support, please feel free to email us at
        support@loremgamin.com.
      </p>
    </div>
  );
}

export default ThankYou;
