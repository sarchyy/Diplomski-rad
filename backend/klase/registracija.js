import { useState } from "react";

const Registracija = () => {
    const [ime, setIme] = useState("");
    const [prezime, setPrezime] = useState("");
    const [email, setEmail] = useState("");
    const [lozinka, setLozinka] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:3001/registracija", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ime, prezime, email, lozinka }),
        });

        const data = await response.json();
        if (response.ok) {
            alert("Uspješna registracija!");
        } else {
            alert("Greška: " + data.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Ime" value={ime} onChange={(e) => setIme(e.target.value)} />
            <input type="text" placeholder="Prezime" value={prezime} onChange={(e) => setPrezime(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Lozinka" value={lozinka} onChange={(e) => setLozinka(e.target.value)} />
            <button type="submit">Registruj se</button>
        </form>
    );
};

export default Registracija;
