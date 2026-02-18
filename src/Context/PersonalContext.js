import { createContext, useContext, useState } from "react";

const PersonalContext = createContext(null);

function PersonalProvider({ children }) {
  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <PersonalContext.Provider
      value={{
        step,
        name,
        email,
        phone,
        setName,
        setEmail,
        setPhone,
        setStep,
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
