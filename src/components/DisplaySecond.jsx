
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaContext";

function DisplaySecond() {

    const { isOnSecond } = useContext(LampadinaContext);

    return (
        <p className={`lamp-status${isOnSecond ? " is-on" : ""}`} aria-live="polite">
            <span className="status-indicator" aria-hidden="true" />
            {isOnSecond ? "Accesa" : "Spenta"}
        </p>
    );
}

export default DisplaySecond;
