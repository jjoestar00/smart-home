
import Switch from "./Switch";
import Display from "./Display";
import SwitchSecond from "./SwitchSecond";
import DisplaySecond from "./DisplaySecond";

function Room() {
    return (
        <>
            <h1>Stanza Smart</h1>

            <h2>Prima lampadina</h2>
            <Switch />
            <Display />

            <h2>Seconda lampadina</h2>
            <SwitchSecond />
            <DisplaySecond />
        </>
    );
}

export default Room;
