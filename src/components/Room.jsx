import Switch from "./Switch";
import { useContext } from "react";
import { LampadinaContext } from "../context/LampadinaCOntext";

function Room() {
    const { isOn } =useContext(LampadinaContext);
    return (
    <>
        <h1>Stanza Smart</h1>
        <Switch />
<p>
    {isOn ? "Lampadina Accesa 💡" : "Lampadina Spenta 🌑"}
</p>
    </>
);
}

export default Room;