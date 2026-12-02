
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaContext";

function SwitchSecond() {

    const { isOnSecond, setIsOnSecond } = useContext(LampadinaContext);

    return (
        <button className={`lamp-toggle${isOnSecond ? " is-on" : ""}`} onClick={() => setIsOnSecond(!isOnSecond)} aria-pressed={isOnSecond}>
            {isOnSecond ? "Spegni luce" : "Accendi luce"}
        </button>
    );
}

export default SwitchSecond;
