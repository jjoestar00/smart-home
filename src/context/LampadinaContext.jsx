
import { createContext, useState } from "react";

// Creiamo il Context
const LampadinaContext = createContext();

// Creiamo il Provider
function LampadinaProvider({ children }) {

    // Stato della prima lampadina
    const [isOn, setIsOn] = useState(false);

    // Stato della seconda lampadina
    const [isOnSecond, setIsOnSecond] = useState(false);

    return (
        <LampadinaContext.Provider
            value={{
                isOn,
                setIsOn,
                isOnSecond,
                setIsOnSecond
            }}
        >
            {children}
        </LampadinaContext.Provider>
    );
}

export { LampadinaContext, LampadinaProvider };
