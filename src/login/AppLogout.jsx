import { useState } from "react";
import Home from "./Home.jsx";

export default function AppLogout() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    return (
        <div style={{textAlign: "center", marginTop: 50}}>
            {isLoggedIn ? (
                <Home onlogout={handleLogout} />
            ) : (
                <div>
                    <h1>Please log in to continue</h1>
                    <button onClick={handleLogin}>Login</button>
                </div>
            )}
        </div>
    );

}