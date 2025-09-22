import { useState } from 'react';
import './Prijava.css';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Molimo unesite email i lozinku!');
            return;
        }
        try {
            const response = await fetch('http://localhost:3000/korisnik/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, lozinka: password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Neispravni podaci');
            }

            if (!data.korisnik || !data.korisnik.korisnikId) {
                throw new Error('Autentikacija neuspješna');
            }
            localStorage.setItem('korisnikId', data.korisnik.korisnikId);
            localStorage.setItem('uloga', data.korisnik.uloga || 'korisnik');
            localStorage.removeItem('gost');

            window.location.href = '/';
        } catch (err) {
            setError(err.message || 'Greška prilikom prijave!');
        }
    };

    const nastaviKaoGost = () => {
        localStorage.setItem('gost', 'true');
        localStorage.removeItem('korisnikId');
        localStorage.removeItem('uloga');
        window.location.href = '/gost';
    };

    return (
        <div className="loginPageGlobal">
            <div className="left-side">
                <h1>Dobrodošli!</h1>
                <p>Ulogujte se i uživajte u našim uslugama.</p>
                <button onClick={nastaviKaoGost}>Nastavi kao gost</button>
            </div>

            <div className="right-side">
                <form className="login-form" onSubmit={handleSubmit}>
                    <h2>Prijava</h2>
                    {error && <div className="error">{error}</div>}
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Unesite svoj email"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Lozinka</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Unesite svoju lozinku"
                            required
                        />
                    </div>
                    <button type="submit" className="btn">Prijavite se</button>
                    <p className="signup-link">
                        Nemate nalog? <a href="/registracija">Registrujte se</a>
                    </p>
                </form>
            </div>
        </div>
    );
}
