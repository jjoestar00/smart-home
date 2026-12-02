
import Switch from "./Switch";
import Display from "./Display";
import SwitchSecond from "./SwitchSecond";
import DisplaySecond from "./DisplaySecond";

function Room() {
    return (
        <main className="dashboard">
            <header className="dashboard-header">
                <div className="brand-mark" aria-hidden="true">⌂</div>
                <span className="eyebrow">SMART HOME <span>•</span> CONTROLLO LUCI</span>
                <h1>La tua casa,<br /><span>sotto controllo.</span></h1>
                <p>Gestisci l’illuminazione della tua stanza in un tocco.</p>
            </header>

            <section className="lamp-grid" aria-label="Controlli delle lampadine">
                <article className="lamp-card">
                    <div className="lamp-card-top">
                        <div className="lamp-icon" aria-hidden="true">✦</div>
                        <span className="lamp-number">01</span>
                    </div>
                    <p className="card-label">ILLUMINAZIONE</p>
                    <h2>Lampadina uno</h2>
                    <Display />
                    <Switch />
                </article>

                <article className="lamp-card">
                    <div className="lamp-card-top">
                        <div className="lamp-icon" aria-hidden="true">✦</div>
                        <span className="lamp-number">02</span>
                    </div>
                    <p className="card-label">ILLUMINAZIONE</p>
                    <h2>Lampadina due</h2>
                    <DisplaySecond />
                    <SwitchSecond />
                </article>
            </section>

            <footer className="dashboard-footer">
                <span className="connection-dot" aria-hidden="true" />
                Tutti i dispositivi sono pronti
            </footer>
        </main>
    );
}

export default Room;
