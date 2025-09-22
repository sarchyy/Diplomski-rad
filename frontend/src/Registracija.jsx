import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registracija.css";

const API = "http://localhost:3000";

const Registracija = () => {
    const [ime, setIme] = useState("");
    const [prezime, setPrezime] = useState("");
    const [email, setEmail] = useState("");
    const [lozinka, setLozinka] = useState("");
    const [greska, setGreska] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGreska("");

        try {
            const response = await fetch(`${API}/korisnik/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ime: ime.trim(),
                    prezime: prezime.trim(),
                    email: email.trim(),
                    lozinka,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (response.ok) {
                alert("Dobrodošli! Vaša avantura počinje sada!");

                localStorage.setItem("gost", "true");
                localStorage.removeItem("korisnikId");
                localStorage.removeItem("uloga");
                navigate("/prijava");
            } else {
                // 409 = email već postoji
                setGreska(data.message || "Došlo je do greške pri registraciji.");
            }
        } catch {
            setGreska("Greška pri komunikaciji sa serverom.");
        }
    };

    return (
        <div className="registracija-container">
            <div className="registracija-box">
                <h2>Pridruži se i istraži svijet!</h2>

                {greska && <div className="error">{greska}</div>}

                <form onSubmit={handleSubmit} className="registracija-forma">
                    <input
                        type="text"
                        placeholder="Ime"
                        value={ime}
                        onChange={(e) => setIme(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Prezime"
                        value={prezime}
                        onChange={(e) => setPrezime(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Lozinka"
                        value={lozinka}
                        onChange={(e) => setLozinka(e.target.value)}
                        required
                    />
                    <button type="submit">Registruj se</button>
                </form>

                <p>
                    Već imaš nalog? <a href="/prijava">Prijavi se ovdje</a>
                </p>
            </div>
        </div>
    );
};

export default Registracija;
