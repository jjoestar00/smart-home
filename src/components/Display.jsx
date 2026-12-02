
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaContext";

function Display() {

    const { isOn } = useContext(LampadinaContext);

    return (
        <h3>
            {isOn ? "Accesa 💡" : "Spenta 🌑"}
        </h3>
    );
}

export default Display;
