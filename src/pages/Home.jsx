import React, { useEffect, useState } from "react";
import NavBar from "../components/navbar/NavBar";
import Dropdown from "../components/dropDown/Dropdown";
import CommandPalette from "../components/palette/CommandPalette";
import Intro from "../components/intro/Intro";
import About from "../components/about/About";
import Experience from "../components/experience/Experience";
import Skills from "../components/skills/Skills";
import Projects from "../components/projects/Projects";
import Footer from "../components/footer/Footer";

const Home = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [paletteOpen, setPaletteOpen] = useState(false);
    const toggle = () => {
        setIsOpen(!isOpen);
    };

    // ⌘K / Ctrl+K toggles the command palette from anywhere.
    useEffect(() => {
        const onKeyDown = e => {
            if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setPaletteOpen(open => !open);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    return (
        <div>
            <NavBar toggle={toggle} openPalette={() => setPaletteOpen(true)} />
            <Dropdown isOpen={isOpen} toggle={toggle} />
            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
            <main>
                <Intro />
                <About />
                <Experience />
                <Skills />
                <Projects />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
