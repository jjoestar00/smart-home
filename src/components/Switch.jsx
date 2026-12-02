
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaContext";

function Switch() {

    const { isOn, setIsOn } = useContext(LampadinaContext);

    return (
        <button className={`lamp-toggle${isOn ? " is-on" : ""}`} onClick={() => setIsOn(!isOn)} aria-pressed={isOn}>
            {isOn ? "Spegni luce" : "Accendi luce"}
        </button>
    );
}

export default Switch;
