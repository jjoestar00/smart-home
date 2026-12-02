import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaCOntext";

function Switch() {
    const { isOn, setIsOn } = useContext(LampadinaContext);

    return (
        <button onClick={() => setIsOn(!isOn)}>
    Accendi / Spegni
</button>
    );
}

export default Switch;