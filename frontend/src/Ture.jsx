import React, { useEffect, useState } from "react";
import "./Ture.css";

export default function Ture() {
    const [ture, setTure] = useState([]);
    const [pretraga, setPretraga] = useState("");
    const [korisnikId, setKorisnikId] = useState("");

    useEffect(() => {
        fetch("http://localhost:3000/ture")
            .then(res => res.json())
            .then(data => setTure(data))
            .catch(err => console.error("Greška pri dohvatu tura:", err));

        setKorisnikId(localStorage.getItem("korisnikId"));
    }, []);

    const filtriraneTure = Array.isArray(ture)
        ? ture.filter(tura =>
            tura.naziv.toLowerCase().includes(pretraga.toLowerCase()))
        : [];

    const obrisiTuru = async (turaId) => {
        const potvrda = window.confirm("Da li ste sigurni da želite obrisati destinaciju?");
        if (!potvrda) return;

        try {
            const res = await fetch(`http://localhost:3000/ture/${turaId}`, {
                method: "DELETE"
            });

            if (res.ok) {
                setTure(prev => prev.filter(t => t.turaId !== turaId));
            } else {
                alert("Greška pri brisanju ture.");
            }
        } catch (err) {
            console.error("Greška:", err);
            alert("Došlo je do greške.");
        }
    };

    return (
        <>
            <nav className="navbar">
                <ul>
                    <li><a href="/"> Početna </a></li>
                    <li><a href="/mojeRezervacije">Moje rezervacije</a></li>
                    <li><a href="/ture">Destinacije</a></li>
                    <li><a href="/kontakt">Kontakt</a></li>

                </ul>
            </nav>

            <div className="ture-wrapper">
                <div className="ture-pretraga">
                    <input
                        type="text"
                        placeholder="Pretraži destinacije..."
                        value={pretraga}
                        onChange={(e) => setPretraga(e.target.value)}
                    />
                    {korisnikId === "1" && (
                        <div style={{ display: "flex", gap: "10px" }}>
                            <button
                                className="btn-nova"
                                onClick={() => window.location.href = "/dodajTuru"}>
                                + Dodaj destinaciju
                            </button>
                        </div>
                    )}
                </div>

                <div className="ture-grid">
                    {filtriraneTure.map(tura => (
                        <div key={tura.turaId} className="tura-kartica">
                            <img src={tura.slika} alt={tura.naziv} />
                            <h3>{tura.naziv}</h3>
                            <p><strong>Destinacija:</strong> {tura.destinacija}</p>
                            <p><strong>Datum:</strong> {new Date(tura.datum).toLocaleDateString()}</p>
                            <p><strong>Cijena:</strong> {tura.cijena} KM</p>
                            <button
                                className="btn-rezervisi"
                                onClick={() => {
                                    localStorage.setItem("odabranaTura", JSON.stringify(tura));
                                    window.location.href = "/rezervacije";
                                }}>
                                Rezerviši
                            </button>

                            {korisnikId === "1" && (
                                <button
                                    className="btn-obrisi"
                                    onClick={() => obrisiTuru(tura.turaId)}>
                                    Obriši
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <footer className="footer">
                <p>Pratite nas: Facebook | Instagram </p>
            </footer>
        </>
    );
}
