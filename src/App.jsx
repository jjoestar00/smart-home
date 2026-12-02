
import "./App.css";
import { LampadinaProvider } from "./context/LampadinaContext";
import Room from "./components/Room";

function App() {
    return (
        <LampadinaProvider>
            <Room />
        </LampadinaProvider>
    );
}

export default App;
