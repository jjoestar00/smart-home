import { createContext, useState } from "react";

// Creiamo il Context
const LampadinaContext = createContext();

// Creiamo il Provider
function LampadinaProvider({ children }) {
    // Creiamo lo stato globale
    const [isOn, setIsOn] = useState(false);

    // Condividiamo stato e funzione con i componenti figli
    return (
        <LampadinaContext.Provider value={{ isOn, setIsOn }}>
            {children}
        </LampadinaContext.Provider>
    );
}

// Esportiamo entrambi
export { LampadinaContext, LampadinaProvider };