import React from 'react';
import './Kontakt.css';

export default function Kontakt() {
    return (
        <div className="kontakt-container">
            <div className="kontakt-box">
                <h2>Kontaktirajte nas</h2>
                <p>Imate pitanja, prijedloge ili želite rezervaciju putem forme? Javite nam se!</p>
                <form className="kontakt-form">
                    <input type="text" placeholder="Vaše ime" required />
                    <input type="email" placeholder="Email adresa" required />
                    <textarea placeholder="Poruka..." rows="5" required></textarea>
                    <button type="submit">Pošalji poruku</button>
                </form>
                <div className="kontakt-info">
                    <p><strong>Email:</strong> info@agencija.ba</p>
                    <p><strong>Telefon:</strong> +387 61 123 456</p>
                    <p><strong>Adresa:</strong> Trg agencije 7, Zenica</p>
                </div>
            </div>
        </div>
    );
}
