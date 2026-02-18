import { createContext, useContext, useState } from "react";

const PersonalContext = createContext(null);
const ARCADE_COST = 9;
const ADVANCED_COST = 12;
const PRO_COST = 15;

const ADD_ONS_INITIAL = {
  "Online service": false,
  "Larger storage": false,
  "Customizable profile": false,
};

console.log(ADD_ONS_INITIAL["Customizable profile"]);

function PersonalProvider({ children }) {
  const [step, setStep] = useState(1);
  const [isMonthly, setIsMonthly] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [plan, setPlan] = useState("Arcade");

  const [addOns, setAddOns] = useState(ADD_ONS_INITIAL);

  const [confirmed, setConfirmed] = useState(false);

  function getCost(title) {
    if (isMonthly) {
      if (title === "Arcade") return `$${ARCADE_COST}/mo`;
      if (title === "Advanced") return `$${ADVANCED_COST}/mo`;
      if (title === "Pro") return `$${PRO_COST}/mo`;
    }
    if (title === "Arcade") return `$${ARCADE_COST * 10}/yr`;
    if (title === "Advanced") return `$${ADVANCED_COST * 10}/yr`;
    if (title === "Pro") return `$${PRO_COST * 10}/yr`;
  }

  return (
    <PersonalContext.Provider
      value={{
        step,
        name,
        email,
        phone,
        plan,
        isMonthly,
        addOns,
        confirmed,
        setName,
        setEmail,
        setPhone,
        setStep,
        getCost,
        setPlan,
        setIsMonthly,
        setAddOns,
        setConfirmed,
      }}
    >
      {children}
    </PersonalContext.Provider>
  );
}

export function usePerContext() {
  const context = useContext(PersonalContext);
  if (context === null) {
    throw new Error("usePerContext must be used within PersonalProvider");
  }
  return context;
}

export default PersonalProvider;
