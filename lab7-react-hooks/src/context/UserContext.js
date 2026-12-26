
import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
    const [loggedIn, setLoggedIn] = useState(() => {
        return localStorage.getItem("loggedIn") === "true";
    });

    useEffect(() => {
        localStorage.setItem("loggedIn", loggedIn);
    }, [loggedIn]);

    return (
        <UserContext.Provider value={{ loggedIn, setLoggedIn }}>
            {children}
        </UserContext.Provider>
    );
}
