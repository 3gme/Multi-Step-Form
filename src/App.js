import "./App.css";
import styles from "./App.module.css";
import Main from "./Components/Main";
import Steps from "./Components/Steps";
import PersonalProvider from "./Context/PersonalContext";

function App() {
  return (
    <PersonalProvider>
      <div className={styles.container}>
        <div className={styles.layout}>
          <Steps />
          <Main />
        </div>
      </div>
    </PersonalProvider>
  );
}

export default App;
