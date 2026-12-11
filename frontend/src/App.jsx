import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [status, setStatus] = useState("Connecting to server...");

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/health`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Connection failed");
                }
                return res.json();
            })
            .then((data) => {
                setStatus(data.message);
            })
            .catch(() => {
                setStatus("Unable to connect to backend");
            });
    }, []);

    return (
        <div className="app">
            <nav className="navbar">
                <h2>Travel Journal</h2>
            </nav>

            <main className="hero">
                <span className="tag">YOUR PERSONAL TRAVEL DIARY</span>

                <h1>Every journey has a story.</h1>

                <p>
                    Capture your adventures, preserve your memories,
                    and revisit the places that made you smile.
                </p>

                <div className="status">
                    {status}
                </div>
            </main>
        </div>
    );
}

export default App;