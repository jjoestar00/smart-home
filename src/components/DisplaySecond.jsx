
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaContext";

function DisplaySecond() {

    const { isOnSecond } = useContext(LampadinaContext);

    return (
        <h3>
            {isOnSecond ? "Accesa 💡" : "Spenta 🌑"}
        </h3>
    );
}

export default DisplaySecond;
