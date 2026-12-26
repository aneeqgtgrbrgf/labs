
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { UserProvider } from "./context/UserContext";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <UserProvider>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </UserProvider>
);
