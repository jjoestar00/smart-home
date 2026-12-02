import { LampadinaProvider } from "./context/LampadinaCOntext";
import Room from "./components/Room";


function App() {
    return (
        <LampadinaProvider>
            <Room />
        </LampadinaProvider>
    );
}

export default App;