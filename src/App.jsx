import React from "react";
import Home from "./pages/Home";
import "./App.css";
import { Toaster } from "react-hot-toast";
import { useSpotlight } from "./components/common/effects";

const toastOptions = {
    style: {
        background: "var(--surface-2)",
        color: "var(--text)",
        border: "1px solid var(--border)",
    },
};

const App = () => {
    useSpotlight();

    return (
        <div>
            <Toaster position="bottom-center" toastOptions={toastOptions} />
            <Home />
        </div>
    );
};

export default App;
