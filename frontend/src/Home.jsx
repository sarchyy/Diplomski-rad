import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function HomePage() {
    const [ture, setTure] = useState([]);
    const [trenutniIndex, setTrenutniIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:3000/ture")
            .then((res) => res.json())
            .then((data) => setTure(data))
            .catch((err) => console.error("Greška prilikom dohvatanja tura:", err));
    }, []);

    const prikazaneTure = ture.slice(trenutniIndex, trenutniIndex + 4);

    const prethodno = () => setTrenutniIndex((prev) => Math.max(prev - 1, 0));
    const sljedece = () => {
        if (trenutniIndex + 4 < ture.length) setTrenutniIndex((prev) => prev + 1);
    };

    const pregledajTuru = (turaId) => navigate(`/destinacija/${turaId}`);

    const handleLogout = () => {
        localStorage.removeItem("korisnikId");
        window.location.href = "/prijava";
    };

    return (
        <div className="page-container">
            <nav className="navbar">
                <ul>
                    <li><a href="/ture">Destinacije</a></li>
                    <li><a href="/mojeRezervacije">Moje rezervacije</a></li>
                    <li><a href="/kontakt">Kontakt</a></li>
                    {localStorage.getItem("korisnikId") ? (
                        <li><button onClick={handleLogout}>Odjava</button></li>
                    ) : (
                        <>
                            <li><a href="/prijava">Prijava</a></li>
                            <li><a href="/registracija">Registracija</a></li>
                        </>
                    )}
                </ul>
            </nav>

            <main className="content-wrap">
                <header className="hero">
                    <h1>Otkrijte svijet s nama!</h1>
                </header>

                <section className="top-destinacije">
                    <h2>Popularne ture</h2>
                    <div className="slider-kontrole">
                        <button onClick={prethodno} disabled={trenutniIndex === 0}>←</button>
                        <div className="destinacije-grid">
                            {prikazaneTure.map((tura) => (
                                <div className="destinacija" key={tura.turaId}>
                                    <img src={tura.slika} alt={tura.naziv} />
                                    <h3>{tura.naziv}</h3>
                                    <p>Cijena: {tura.cijena} KM</p>
                                    <button onClick={() => pregledajTuru(tura.turaId)}>
                                        Pregled
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button onClick={sljedece} disabled={trenutniIndex + 4 >= ture.length}>→</button>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <p>Pratite nas: Facebook | Instagram</p>
            </footer>
        </div>
    );
}
