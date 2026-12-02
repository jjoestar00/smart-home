
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaContext";

function Display() {

    const { isOn } = useContext(LampadinaContext);

    return (
        <p className={`lamp-status${isOn ? " is-on" : ""}`} aria-live="polite">
            <span className="status-indicator" aria-hidden="true" />
            {isOn ? "Accesa" : "Spenta"}
        </p>
    );
}

export default Display;
