import React, { useEffect, useState } from "react";
import {
    Container,
    Item,
    Links,
    Logo,
    MenuButton,
    MenuIcon,
    PaletteButton,
    Progress,
    ResumeButton,
    Right,
    Wrapper,
} from "./style";
import { profile } from "../../data/resume";

export const navLinks = [
    { to: "about", label: "About" },
    { to: "experience", label: "Experience" },
    { to: "skills", label: "Skills" },
    { to: "projects", label: "Projects" },
    { to: "contact", label: "Contact" },
];

export const scrollProps = { smooth: true, duration: 600, offset: -72 };

export const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

const NavBar = ({ toggle, openPalette }) => {
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setScrolled(window.scrollY > 8);
            setProgress(max > 0 ? window.scrollY / max : 0);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <Container $scrolled={scrolled}>
            <Wrapper>
                <Logo to="home" href="#home" {...scrollProps}>
                    neeraja<span>.p</span>
                </Logo>
                <Right>
                    <Links>
                        {navLinks.map(link => (
                            <Item key={link.to} to={link.to} href={`#${link.to}`} spy {...scrollProps}>
                                {link.label}
                            </Item>
                        ))}
                    </Links>
                    <PaletteButton type="button" onClick={openPalette} aria-label="Open command palette">
                        {isMac ? "⌘" : "Ctrl"} K
                    </PaletteButton>
                    <ResumeButton href={profile.resume} target="_blank" rel="noreferrer">
                        Resume
                    </ResumeButton>
                    <MenuButton onClick={toggle} aria-label="Open menu">
                        <MenuIcon />
                    </MenuButton>
                </Right>
            </Wrapper>
            <Progress $progress={progress} aria-hidden="true" />
        </Container>
    );
};

export default NavBar;
