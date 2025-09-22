import React, { useEffect, useState } from 'react';
import './App.css';
import './Ture.css';
import './MojeRezervacije.css';

export default function MojeRezervacije() {
    const [rezervacije, setRezervacije] = useState([]);
    const korisnikId = localStorage.getItem("korisnikId");

    useEffect(() => {
        fetch(`http://localhost:3000/rezervacije/korisnik/${korisnikId}`)
            .then(res => res.json())
            .then(data => setRezervacije(data))
            .catch(err => console.error("Greška:", err));
    }, [korisnikId]);

    return (
        <div className="page-container">
            <nav className="navbar">
                <ul>
                    <li><a href="/">Početna</a></li>
                    <li><a href="/ture">Destinacije</a></li>
                    <li><a href="/mojeRezervacije">Moje rezervacije</a></li>
                    <li><a href="/kontakt">Kontakt</a></li>
                </ul>
            </nav>

            <main className="content-wrap">
                <header className="hero">
                    <h1>Vaše rezervacije</h1>
                </header>

                <div className="ture-wrapper">
                    {rezervacije.length === 0 ? (
                        <p>Nemate rezervisanih tura.</p>
                    ) : (
                        <div className="ture-grid">
                            {rezervacije.map((rez, index) => (
                                <div key={rez.id || index} className="tura-kartica">
                                    <img src={rez.Tura?.slika} alt={rez.Tura?.naziv || 'Tura'} />
                                    <h3>{rez.Tura?.naziv}</h3>
                                    <p><strong>Destinacija:</strong> {rez.Tura?.destinacija}</p>
                                    <p><strong>Datum ture:</strong> {new Date(rez.Tura?.datum).toLocaleDateString()}</p>
                                    <p><strong>Vaš datum rezervacije:</strong> {new Date(rez.datumRezervacije).toLocaleDateString()}</p>
                                    <p><strong>Cijena:</strong> {rez.Tura?.cijena} KM</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <footer className="footer">
                <p>Pratite nas: Facebook | Instagram </p>
            </footer>
        </div>
    );
}
