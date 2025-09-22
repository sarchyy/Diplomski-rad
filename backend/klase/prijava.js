import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Prijava = ({ setIsAuthenticated }) => {
    const [email, setEmail] = useState("");
    const [lozinka, setLozinka] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:3001/prijava", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, lozinka }),
        });

        const data = await response.json();
        if (response.ok) {
            localStorage.setItem("token", data.token);
            setIsAuthenticated(true);
            navigate("/");
        } else {
            alert("Greška: " + data.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Lozinka" value={lozinka} onChange={(e) => setLozinka(e.target.value)} />
            <button type="submit">Prijavi se</button>
        </form>
    );
};

export default Login;
