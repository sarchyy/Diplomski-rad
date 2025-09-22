import { useState, useEffect } from "react";
import "./Destinacije.css";

export default function Destinacije() {
    const [destinacije, setDestinacije] = useState([]);
    const [filter, setFilter] = useState("");
    const [poruka, setPoruka] = useState("");

    const korisnikId = localStorage.getItem("korisnikId");
    const jeAdmin = korisnikId === "1";
    const jeGost = !korisnikId && localStorage.getItem("gost") === "true";

    useEffect(() => {
        fetch("http://localhost:3000/destinacije")
            .then(res => res.json())
            .then(data => setDestinacije(data))
            .catch(() => setPoruka("Greška pri dohvatu destinacija"));
    }, []);

    const handleRezervacija = (destinacija) => {
        localStorage.setItem("odabranaTura", JSON.stringify(destinacija));
        if (korisnikId) {
            window.location.href = "/rezervacija";
        } else {
            window.location.href = "/prijava";
        }
    };

    const handleBrisanje = async (id) => {
        if (!window.confirm("Da li ste sigurni da želite obrisati destinaciju?")) return;
        const res = await fetch(`http://localhost:3000/destinacije/${id}`, {
            method: "DELETE"
        });
        if (res.ok) {
            setDestinacije(prev => prev.filter(d => d.turaId !== id));
            setPoruka("Destinacija uspješno obrisana.");
        } else {
            setPoruka("Greška prilikom brisanja.");
        }
    };

    const filtrirane = destinacije.filter(dest =>
        dest.naziv.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="destinacije-stranica">
            <h1> Naše Destinacije</h1>

            <div className="kontrole">
                <input
                    type="text"
                    placeholder="🔍 Pretraži po nazivu..."
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                />
                {jeAdmin && (
                    <button onClick={() => window.location.href = "/dodaj-destinaciju"}>
                        Nova destinacija
                    </button>
                )}
            </div>

            {poruka && <p className="poruka">{poruka}</p>}

            <div className="destinacije-lista">
                {filtrirane.map(dest => (
                    <div key={dest.turaId} className="destinacija-kartica">
                        <h2>{dest.naziv}</h2>
                        <p>{dest.opis}</p>
                        <p><strong>Cijena:</strong> {dest.cijena} KM</p>

                        {jeGost ? (
                            <p className="text-sm text-gray-500">Prijava je potrebna za rezervaciju</p>
                        ) : (
                            <button onClick={() => handleRezervacija(dest)}>Rezerviši</button>
                        )}

                        {jeAdmin && (
                            <button className="obrisi" onClick={() => handleBrisanje(dest.turaId)}>
                                Obriši
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
