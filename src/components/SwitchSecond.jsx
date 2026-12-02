
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaContext";

function SwitchSecond() {

    const { isOnSecond, setIsOnSecond } = useContext(LampadinaContext);

    return (
        <button onClick={() => setIsOnSecond(!isOnSecond)}>
            Accendi / Spegni seconda lampadina
        </button>
    );
}

export default SwitchSecond;
