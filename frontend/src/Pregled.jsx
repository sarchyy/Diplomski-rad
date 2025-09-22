import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Pregled.css";

export default function Pregled() {
    const { id } = useParams();
    const [tura, setTura] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3000/ture/${id}`)
            .then(res => res.json())
            .then(data => setTura(data))
            .catch(err => console.error("Greška prilikom dohvatanja ture:", err));
    }, [id]);

    if (!tura) return <p>Učitavanje...</p>;

    return (
        <div className="pregled-container" style={{ backgroundImage: `url(${tura.slika})` }}>
            <div className="pregled-overlay">
                <div className="pregled-box">
                    <h1>{tura.naziv}</h1>
                    <p><strong>Cijena:</strong> {tura.cijena} KM</p>
                    <p><strong>Opis:</strong> {tura.opis || "Nema dodatnih informacija"}</p>
                    <button onClick={() => {
                        localStorage.setItem("odabranaTura", JSON.stringify(tura));
                        window.location.href = "/rezervacije";
                    }}>
                        Rezerviši sada
                    </button>
                </div>
            </div>
        </div>
    );
}
